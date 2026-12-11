#!/usr/bin/env node
/*
  shot.mjs — Chrome headless via CDP, sem dependências (Node 24: WebSocket e fetch globais).

  CLI
    node scripts/browser/shot.mjs <url> [opções]

    --width <px>              largura da janela (padrão 1440)
    --height <px>             altura da janela (padrão 900)
    --dpr <n>                 device pixel ratio (padrão 1)
    --scheme light|dark       emula prefers-color-scheme
    --reduced-motion          emula prefers-reduced-motion: reduce
    --reduced-transparency    emula prefers-reduced-transparency: reduce
    --contrast more           emula prefers-contrast: more
    --ls chave=valor          grava no localStorage antes da carga (repetível)
    --eval "<js>"             executa JS na página depois da carga e imprime o JSON do resultado (repetível)
    --scroll <px>             rola para y antes de medir/capturar
    --measure "<sel>,<sel>"   imprime getBoundingClientRect + estilo computado básico de cada seletor
    --requests                lista todas as requisições de rede
    --console                 lista mensagens de console e exceções
    --wait <ms>               espera extra depois da carga (padrão 400)
    --out <arquivo.png>       salva a captura (viewport; use --full para a página inteira)
    --full                    captura a página inteira

  Exemplo
    node scripts/browser/shot.mjs http://localhost:3001/ --width 390 --scheme dark \
      --eval "document.documentElement.scrollWidth <= innerWidth" --out /tmp/home-390.png

  API (import)
    import { launch } from './shot.mjs';
    const browser = await launch();
    const page = await browser.newPage({ width: 1440, height: 900, scheme: 'dark', reducedTransparency: true, localStorage: { 'lang': 'en' } });
    await page.goto('http://localhost:3001/');
    await page.scrollTo(600);
    const v = await page.eval('document.documentElement.dataset.scrolled');
    const r = await page.measure('header');          // retângulo + estilo computado
    await page.screenshot('/tmp/a.png');
    page.requests;                                     // [{ url, type }]
    page.console;                                      // [{ type, text }]
    await page.pressKey('Tab');
    await browser.close();

  O Chrome é iniciado com --user-data-dir temporário (removido ao fechar) e porta de depuração
  escolhida pelo próprio Chrome (arquivo DevToolsActivePort). Nada é gravado dentro do repositório.
*/
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = [];
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${JSON.stringify(msg.error.data ?? '')})`));
        else resolve(msg.result);
        return;
      }
      for (const fn of this.listeners) fn(msg);
    });
  }

  send(method, params = {}, sessionId) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }

  on(fn) {
    this.listeners.push(fn);
  }
}

async function waitForPort(dir, child) {
  const file = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 100; i += 1) {
    if (child.exitCode !== null) throw new Error(`Chrome encerrou (código ${child.exitCode}).`);
    try {
      const [port, path] = (await readFile(file, 'utf8')).split('\n');
      if (port) return { port, path };
    } catch {
      /* ainda não existe */
    }
    await sleep(100);
  }
  throw new Error('Chrome não abriu a porta de depuração em 10 s.');
}

export async function launch({ chrome = CHROME, extraArgs = [] } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'cdp-chrome-'));
  const child = spawn(
    chrome,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${dir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-background-networking',
      '--hide-scrollbars',
      'about:blank',
      ...extraArgs,
    ],
    { stdio: 'ignore' },
  );
  const { port, path } = await waitForPort(dir, child);
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', () => reject(new Error('Falha ao conectar no CDP.')), { once: true });
  });
  const cdp = new Cdp(ws);

  const pages = [];
  const browser = {
    cdp,
    async newPage(options = {}) {
      const page = await createPage(cdp, options);
      pages.push(page);
      return page;
    },
    async close() {
      try {
        await cdp.send('Browser.close');
      } catch {
        /* já fechou */
      }
      child.kill('SIGKILL');
      await rm(dir, { recursive: true, force: true });
    },
  };
  return browser;
}

async function createPage(cdp, options) {
  const {
    width = 1440,
    height = 900,
    dpr = 1,
    scheme,
    reducedMotion = false,
    reducedTransparency = false,
    contrast,
    localStorage = {},
  } = options;

  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => cdp.send(method, params, sessionId);

  const page = { requests: [], console: [], targetId, sessionId };

  cdp.on((msg) => {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === 'Network.requestWillBeSent') {
      page.requests.push({ url: msg.params.request.url, type: msg.params.type });
    } else if (msg.method === 'Runtime.consoleAPICalled') {
      const text = msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ');
      page.console.push({ type: msg.params.type, text });
    } else if (msg.method === 'Runtime.exceptionThrown') {
      page.console.push({ type: 'exception', text: msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text });
    } else if (msg.method === 'Log.entryAdded') {
      page.console.push({ type: `log.${msg.params.entry.level}`, text: msg.params.entry.text });
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: false });

  const features = [{ name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' }];
  if (scheme) features.push({ name: 'prefers-color-scheme', value: scheme });
  if (reducedTransparency) features.push({ name: 'prefers-reduced-transparency', value: 'reduce' });
  if (contrast) features.push({ name: 'prefers-contrast', value: contrast });
  await send('Emulation.setEmulatedMedia', { features });

  const entries = Object.entries(localStorage);
  if (entries.length > 0) {
    const source = `try{${entries.map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(String(v))})`).join(';')}}catch(e){}`;
    await send('Page.addScriptToEvaluateOnNewDocument', { source });
  }

  page.goto = async (url, { wait = 400 } = {}) => {
    const loaded = new Promise((resolve) => {
      const fn = (msg) => {
        if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') {
          cdp.listeners = cdp.listeners.filter((l) => l !== fn);
          resolve();
        }
      };
      cdp.on(fn);
    });
    await send('Page.navigate', { url });
    await loaded;
    await sleep(wait);
  };

  page.eval = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };

  page.scrollTo = async (y, { wait = 450 } = {}) => {
    await page.eval(`scrollTo({ top: ${Number(y)}, behavior: 'instant' })`);
    await sleep(wait);
  };

  page.pressKey = async (key) => {
    const codes = { Tab: 9, Enter: 13, Escape: 27 };
    const base = { key, code: key, windowsVirtualKeyCode: codes[key] ?? 0 };
    await send('Input.dispatchKeyEvent', { type: 'keyDown', ...base });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
    await sleep(150);
  };

  page.measure = (selector) =>
    page.eval(`(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        selector: ${JSON.stringify(selector)},
        rect: { x: +r.x.toFixed(2), y: +r.y.toFixed(2), width: +r.width.toFixed(2), height: +r.height.toFixed(2) },
        style: {
          display: cs.display, position: cs.position, opacity: cs.opacity, color: cs.color,
          background: cs.backgroundColor, borderRadius: cs.borderRadius, fontSize: cs.fontSize,
          fontWeight: cs.fontWeight, padding: cs.padding, backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
        },
      };
    })()`);

  page.screenshot = async (file, { fullPage = false } = {}) => {
    const params = { format: 'png', captureBeyondViewport: fullPage };
    if (fullPage) {
      const { contentSize } = await send('Page.getLayoutMetrics');
      params.clip = { x: 0, y: 0, width: contentSize.width, height: contentSize.height, scale: 1 };
    }
    const { data } = await send('Page.captureScreenshot', params);
    await writeFile(file, Buffer.from(data, 'base64'));
    return file;
  };

  page.close = () => cdp.send('Target.closeTarget', { targetId });
  return page;
}

function parseArgs(argv) {
  const opts = { evals: [], ls: {}, wait: 400 };
  const rest = [...argv];
  opts.url = rest.shift();
  while (rest.length > 0) {
    const flag = rest.shift();
    switch (flag) {
      case '--width': opts.width = Number(rest.shift()); break;
      case '--height': opts.height = Number(rest.shift()); break;
      case '--dpr': opts.dpr = Number(rest.shift()); break;
      case '--scheme': opts.scheme = rest.shift(); break;
      case '--reduced-motion': opts.reducedMotion = true; break;
      case '--reduced-transparency': opts.reducedTransparency = true; break;
      case '--contrast': opts.contrast = rest.shift(); break;
      case '--ls': { const [k, ...v] = rest.shift().split('='); opts.ls[k] = v.join('='); break; }
      case '--eval': opts.evals.push(rest.shift()); break;
      case '--scroll': opts.scroll = Number(rest.shift()); break;
      case '--measure': opts.measure = rest.shift().split(',').map((s) => s.trim()); break;
      case '--requests': opts.requests = true; break;
      case '--console': opts.console = true; break;
      case '--wait': opts.wait = Number(rest.shift()); break;
      case '--out': opts.out = rest.shift(); break;
      case '--full': opts.full = true; break;
      default: throw new Error(`Opção desconhecida: ${flag}`);
    }
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.url) {
    console.error('Uso: node scripts/browser/shot.mjs <url> [opções]  (veja o topo do arquivo)');
    process.exit(2);
  }
  const browser = await launch();
  try {
    const page = await browser.newPage({ ...opts, localStorage: opts.ls });
    await page.goto(opts.url, { wait: opts.wait });
    if (opts.scroll !== undefined) await page.scrollTo(opts.scroll);
    for (const expression of opts.evals) console.log(JSON.stringify(await page.eval(expression)));
    for (const selector of opts.measure ?? []) console.log(JSON.stringify(await page.measure(selector)));
    if (opts.requests) console.log(JSON.stringify(page.requests, null, 2));
    if (opts.console) console.log(JSON.stringify(page.console, null, 2));
    if (opts.out) console.log(await page.screenshot(opts.out, { fullPage: opts.full }));
  } finally {
    await browser.close();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
