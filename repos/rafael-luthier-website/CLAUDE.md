# Rafael Oliveira Luthier · Website (Next.js, App Router)

Base do website. Estrutura derivada das skills `web-project-structure` e `web-ui-components`, adaptada de Vite/Ant Design para Next.js + CSS Modules.

## Regras de estilo — SEMPRE

1. **Tokens de cor**: toda cor vem de `src/theme/colors.css` (claro/escuro). Nunca cor literal (`#fff`, `rgb()`, `rgba()`) em `.module.css`, `globals.css` ou TSX. Cor nova = novo token em `colors.css`, nos dois temas.
2. **Tokens estruturais**: espaço, raio, fonte, duração e layout vêm de `src/theme/structure.css`. Se faltar, crie o token lá.
3. **`globals.css`** (`src/app/globals.css`): só importa os tokens, reset e base de elementos. Nada de estilo de página ou componente.
4. **`styles.module.css`**: toda página e todo componente tem o seu, ao lado do arquivo (`page.module.css` em rotas do App Router; `styles.module.css` dentro de `components/<Nome>/`). Consome só `var(--token)`.
5. **Nunca CSS inline**: sem `style={{}}`, sem `style.cssText`, sem `<style>` em TSX. O ESLint bloqueia a prop `style`. Valor dinâmico: troque `className`/`data-*` e trate no `.module.css`.

## Estrutura (`src/`)

- `app/` rotas, layouts e `globals.css`; rotas só compõem `features/<domínio>/pages/*Page`
- `components/` biblioteca reutilizável; uma pasta por componente com `index.tsx` + `styles.module.css`; exporta pelo `components/index.ts`. Procure aqui antes de criar. Tipos de props com sufixo `PropsType`; defaults na desestruturação.
- `features/<dominio>/` `pages/`, `components/`, `http/`, `types.ts`, `utils/`
- `config/` `hooks/` `http/` `layouts/` `providers/` `services/` `shared/` `storage/` `utils/` `assets/`
- `theme/` tokens CSS (`colors.css`, `structure.css`)
- `Environment.ts` único acesso a env (`NEXT_PUBLIC_*`)

## Convenções

- Nomes no código sempre em inglês.
- Imports de `src/` sempre pelo alias `~/`; nunca relativo para subir acima da feature.
- Prefira `Container` a `div` crua.
- Tema escuro: automático (`prefers-color-scheme`) ou forçado via `data-theme="dark|light"` no `<html>`.
- `npm run check:style` confere as regras de estilo; `node scripts/browser/shot.mjs` captura a página no Chrome headless.
- Ao fim de cada tarefa: log técnico em `logs/` na raiz do workspace (skill `creating-logs`).
