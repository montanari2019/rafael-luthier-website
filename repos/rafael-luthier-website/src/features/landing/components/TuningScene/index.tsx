import { Icon } from '~/components';

import styles from './styles.module.css';

// Posição (x) de cada traste na vista lateral, da nut até o corpo.
const FRET_X = [
  118.7, 176.4, 230.9, 282.4, 330.9, 376.8, 420.0, 460.8, 499.4, 535.8, 570.1, 602.5, 633.1, 662.0, 689.2, 714.9, 739.2,
  762.1, 783.8, 804.2,
];

/** Regulagem em uma imagem: vista lateral, a corda alta desce até a altura certa (só @keyframes). */
export default function TuningScene() {
  return (
    <div className={styles.tuning}>
      <div className={styles.stage}>
        <div className={styles.top} aria-hidden="true">
          <p className={styles.status}>
            <span className={styles.high}>
              <i />
              Corda alta: o dedo sofre pra apertar
            </span>
            <span className={styles.adjusting}>
              <i />
              Ajustando tensor, nut e rastilho…
            </span>
            <span className={styles.ok}>
              <i />
              Corda na altura certa: leve e sem trastejar
            </span>
          </p>
          <span className={styles.ready}>
            <Icon name="check" />
            Pronto pra tocar
          </span>
        </div>
        <svg
          className={styles.scene}
          viewBox="0 30 1200 196"
          role="img"
          aria-label="Animação de uma regulagem: vista lateral do instrumento, a corda alta desce até a altura certa sobre os trastes"
        >
          <defs>
            <linearGradient id="tuning-neck" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--art-neck-1)" />
              <stop offset="1" stopColor="var(--art-neck-2)" />
            </linearGradient>
            <linearGradient id="tuning-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--art-top-1)" />
              <stop offset="1" stopColor="var(--art-top-2)" />
            </linearGradient>
          </defs>
          <g className={styles.all}>
            <path className={styles.body} fill="url(#tuning-top)" d="M840 150H1200V214H840c-18 0-30-20-30-32s12-32 30-32z" />
            <rect className={styles.neck} fill="url(#tuning-neck)" x="40" y="156" width="820" height="30" rx="8" />
            <rect className={styles.fretboard} x="60" y="150" width="790" height="8" rx="2" />
            <g className={styles.frets}>
              {FRET_X.map((x) => (
                <rect key={x} x={x} y="141" width="5" height="10" rx="2.5" />
              ))}
            </g>
            <rect className={styles.nut} x="46" y="134" width="16" height="22" rx="3" />
            <rect className={styles.bridge} x="1110" y="138" width="78" height="14" rx="5" />
            <rect className={styles.saddle} x="1144" y="60" width="12" height="90" rx="3" />
            <g className={styles.vibrate}>
              <line className={styles.string} x1="60" y1="140" x2="1150" y2="140" />
            </g>
            <line className={styles.gap} x1="605" y1="100" x2="605" y2="144" />
            <circle className={styles.gapCap} cx="605" cy="144" r="4" />
            <path className={styles.key} d="M1150 34v24M1139 48l11 11 11-11" />
            <text className={styles.label} x="54" y="214" textAnchor="middle">
              nut
            </text>
            <text className={styles.label} x="605" y="214" textAnchor="middle">
              12ª casa
            </text>
            <text className={styles.label} x="1150" y="200" textAnchor="middle">
              rastilho
            </text>
          </g>
        </svg>
      </div>
      <p className={styles.caption}>
        <b>O que a regulagem faz, em uma imagem.</b> Na bancada eu ajusto tensor, nut e rastilho até a corda ficar na
        altura certa pro seu jeito de tocar. Cada instrumento tem a sua.
      </p>
    </div>
  );
}
