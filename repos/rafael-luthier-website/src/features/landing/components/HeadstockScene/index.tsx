import styles from './styles.module.css';

// Tarraxas (esquerda e direita): posição da base e contorno do botão.
const TUNERS = [
  { x: 54, y: 234.5, d: 'M54 224c-14 0-22 6-22 14s8 14 22 14c4 0 6-3 6-6v-16c0-3-2-6-6-6z' },
  { x: 53, y: 158.5, d: 'M53 148c-14 0-22 6-22 14s8 14 22 14c4 0 6-3 6-6v-16c0-3-2-6-6-6z' },
  { x: 52, y: 82.5, d: 'M52 72c-14 0-22 6-22 14s8 14 22 14c4 0 6-3 6-6v-16c0-3-2-6-6-6z' },
  { x: 178, y: 82.5, d: 'M208 72c14 0 22 6 22 14s-8 14-22 14c-4 0-6-3-6-6v-16c0-3 2-6 6-6z' },
  { x: 177, y: 158.5, d: 'M207 148c14 0 22 6 22 14s-8 14-22 14c-4 0-6-3-6-6v-16c0-3 2-6 6-6z' },
  { x: 176, y: 234.5, d: 'M206 224c14 0 22 6 22 14s-8 14-22 14c-4 0-6-3-6-6v-16c0-3 2-6 6-6z' },
];

// Buchas das tarraxas (centro de cada uma).
const POSTS = [
  [98, 238],
  [97, 162],
  [96, 86],
  [164, 86],
  [163, 162],
  [162, 238],
];

const FRETS = [
  { y: 359.7, x: 102.5, w: 55.0 },
  { y: 396.8, x: 102.0, w: 55.9 },
  { y: 431.8, x: 101.6, w: 56.8 },
  { y: 464.8, x: 101.2, w: 57.6 },
  { y: 496.0, x: 100.8, w: 58.3 },
  { y: 525.4, x: 100.5, w: 59.0 },
  { y: 553.2, x: 100.2, w: 59.7 },
  { y: 579.4, x: 99.8, w: 60.3 },
];

const INLAYS = [415.9, 482.0, 540.9];

// Cordas: ponto de partida no braço (`top`), ponto final no braço (`neck`) e na mão (`head`, `y`).
const STRINGS = [
  { top: 111, neck: 108.0, head: 102.3, y: 238, w: 2.3, wound: true },
  { top: 119, neck: 117.2, head: 101.3, y: 162, w: 2.0, wound: true },
  { top: 127, neck: 126.5, head: 100.3, y: 86, w: 1.7, wound: true },
  { top: 134, neck: 134.6, head: 159.7, y: 86, w: 1.4, wound: true },
  { top: 141, neck: 142.8, head: 158.7, y: 162, w: 1.0, wound: false },
  { top: 149, neck: 152.0, head: 157.7, y: 238, w: 0.85, wound: false },
];

const stringStroke = (wound: boolean) => (wound ? 'url(#hs-bronze)' : 'var(--art-steel)');

const CRACK = 'M84 278 96 286 106 277 118 292 130 281 142 294 154 283 168 290 176 281';
const HEAD_OUTLINE =
  'M101 322C99 306 88 298 83 284L76 40C76 28 82 22 94 21Q130 16 166 21C178 22 184 28 184 40L177 284C172 298 161 306 159 322Z';

/** A "mão" do violão quebra, volta ao lugar, a trinca é colada e o acabamento é recuperado (só @keyframes). */
export default function HeadstockScene() {
  return (
    <figure className={styles.figure}>
      <svg
        className={styles.headstock}
        viewBox="0 0 260 600"
        role="img"
        aria-label="Animação: a mão do violão quebrada volta para o lugar, a trinca é colada e o acabamento é recuperado"
      >
        <defs>
          <linearGradient id="hs-head" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--art-head-1)" />
            <stop offset=".22" stopColor="var(--art-head-2)" />
            <stop offset=".55" stopColor="var(--art-head-3)" />
            <stop offset=".8" stopColor="var(--art-head-4)" />
            <stop offset="1" stopColor="var(--art-head-5)" />
          </linearGradient>
          <linearGradient id="hs-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--white)" stopOpacity=".1" />
            <stop offset=".35" stopColor="var(--white)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hs-board" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--art-board-1)" />
            <stop offset=".5" stopColor="var(--art-board-2)" />
            <stop offset="1" stopColor="var(--art-board-3)" />
          </linearGradient>
          <linearGradient id="hs-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--art-side-1)" />
            <stop offset="1" stopColor="var(--art-side-2)" />
          </linearGradient>
          <linearGradient id="hs-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--art-metal-1)" />
            <stop offset=".5" stopColor="var(--art-metal-2)" />
            <stop offset="1" stopColor="var(--art-metal-3)" />
          </linearGradient>
          <linearGradient id="hs-knob" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--art-knob-1)" />
            <stop offset=".35" stopColor="var(--art-knob-2)" />
            <stop offset=".7" stopColor="var(--art-knob-3)" />
            <stop offset="1" stopColor="var(--art-knob-4)" />
          </linearGradient>
          <radialGradient id="hs-bush" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="var(--art-bush-1)" />
            <stop offset=".45" stopColor="var(--art-bush-2)" />
            <stop offset="1" stopColor="var(--art-bush-3)" />
          </radialGradient>
          <radialGradient id="hs-pin" cx=".4" cy=".35" r=".7">
            <stop offset="0" stopColor="var(--art-pin-1)" />
            <stop offset="1" stopColor="var(--art-pin-2)" />
          </radialGradient>
          <linearGradient id="hs-bronze" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--art-bronze-1)" />
            <stop offset="1" stopColor="var(--art-bronze-2)" />
          </linearGradient>
          <linearGradient id="hs-fret" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--art-fret-1)" />
            <stop offset=".6" stopColor="var(--art-fret-2)" />
            <stop offset="1" stopColor="var(--art-fret-3)" />
          </linearGradient>
          <radialGradient id="hs-pearl" cx=".4" cy=".35" r=".7">
            <stop offset="0" stopColor="var(--art-pearl-1)" />
            <stop offset=".6" stopColor="var(--art-pearl-2)" />
            <stop offset="1" stopColor="var(--art-pearl-3)" />
          </radialGradient>
        </defs>

        {/* braço */}
        <path d="M100 330 L94 600 H166 L160 330 Z" fill="url(#hs-side)" />
        <path d="M102 322 L97 600 H163 L158 322 Z" fill="url(#hs-board)" />
        <path d="M102 322 L97 600M158 322 L163 600" stroke="var(--art-board-edge)" strokeWidth="1.6" opacity=".55" />
        <g>
          {FRETS.map((fret) => (
            <rect key={fret.y} x={fret.x} y={fret.y} width={fret.w} height="3.2" rx="1.2" fill="url(#hs-fret)" />
          ))}
        </g>
        <g>
          {INLAYS.map((y) => (
            <circle key={y} cx="130" cy={y} r="4.6" fill="url(#hs-pearl)" />
          ))}
        </g>
        <g fill="none" strokeLinecap="round">
          {STRINGS.map((string) => (
            <path
              key={string.top}
              d={`M${string.top} 323 L${string.neck} 600`}
              stroke={stringStroke(string.wound)}
              strokeWidth={string.w}
            />
          ))}
        </g>

        {/* mão (headstock): a parte que "quebrou" e volta pro lugar */}
        <g className={styles.head}>
          <g>
            {TUNERS.map((tuner) => (
              <g key={`${tuner.x}-${tuner.y}`}>
                <rect x={tuner.x} y={tuner.y} width="30" height="7" rx="2" fill="url(#hs-metal)" />
                <path d={tuner.d} fill="url(#hs-knob)" stroke="var(--art-knob-edge)" strokeWidth=".8" />
              </g>
            ))}
          </g>
          <path d={HEAD_OUTLINE} fill="url(#hs-head)" stroke="var(--art-head-edge)" strokeWidth="1.2" />
          <path d={HEAD_OUTLINE} fill="url(#hs-gloss)" />
          <path d="M80 42 86 280M180 42 174 280" stroke="var(--white)" strokeOpacity=".07" strokeWidth="2" />
          <path
            className={styles.mark}
            d="M130 38c8 0 12.5 2.6 12.5 7.2 0 5.6-7 11.6-12.5 14.4-5.5-2.8-12.5-8.8-12.5-14.4 0-4.6 4.5-7.2 12.5-7.2z"
          />
          <g fill="none" strokeLinecap="round">
            {STRINGS.map((string) => (
              <path
                key={string.top}
                d={`M${string.top} 318 L${string.head} ${string.y}`}
                stroke={stringStroke(string.wound)}
                strokeWidth={string.w}
              />
            ))}
          </g>
          <g>
            {POSTS.map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <circle r="10.5" fill="url(#hs-bush)" stroke="var(--art-bush-edge)" strokeWidth=".8" />
                <circle r="6.2" fill="none" stroke="var(--art-bush-ring)" strokeWidth="1" />
                <circle r="4.2" fill="url(#hs-pin)" />
              </g>
            ))}
          </g>
        </g>
        <rect
          x="100"
          y="314"
          width="60"
          height="9"
          rx="2"
          fill="var(--art-nut-bar)"
          stroke="var(--art-nut-bar-edge)"
          strokeWidth=".6"
        />

        {/* trinca e colagem */}
        <path className={styles.crack} d={CRACK} />
        <path className={styles.glue} pathLength="1" d={CRACK} />
      </svg>
      <ol className={styles.stages} aria-hidden="true">
        <li className={styles.stage1}>Quebrou</li>
        <li className={styles.stage2}>Alinhado e colado</li>
        <li className={styles.stage3}>Acabamento recuperado</li>
      </ol>
    </figure>
  );
}
