import classNames from '~/utils/classNames';

import { GRAIN_PATHS, NAME_PATH, PICK_CLIP_PATH, PICK_CUTS_PATH, PICK_PATH, SCRIPT_PATH } from './art';
import styles from './styles.module.css';

const SPRITE_ID = 'logo-art';
const CLIP_ID = 'logo-pick-clip';
const GRAIN_FILLS = ['var(--logo-grain-1)', 'var(--logo-grain-2)', 'var(--logo-grain-3)'] as const;

export type LogoPropsType = {
  className?: string;
};

/**
 * Desenho da logo (vetor) definido uma única vez no documento. Renderize `LogoSprite` uma vez no layout
 * e use `Logo` onde a marca aparecer, em qualquer tamanho.
 */
export function LogoSprite() {
  return (
    <svg className={styles.sprite} width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={CLIP_ID}>
          <path d={PICK_CLIP_PATH} />
        </clipPath>
        <symbol id={SPRITE_ID} viewBox="0 0 480 480">
          <circle cx="240" cy="240" r="240" fill="var(--logo-rim)" />
          <circle cx="240" cy="240" r="226" fill="var(--logo-ground)" />
          {GRAIN_PATHS.map((d, index) => (
            <path key={GRAIN_FILLS[index]} d={d} fill={GRAIN_FILLS[index]} fillRule="evenodd" />
          ))}
          <circle cx="240" cy="240" r="226.9" fill="none" stroke="var(--logo-orange)" strokeWidth="6.8" />
          <path d={PICK_PATH} fill="var(--logo-orange)" />
          <path d={PICK_CUTS_PATH} fill="var(--logo-ground)" fillRule="evenodd" clipPath={`url(#${CLIP_ID})`} />
          <rect x="103.8" y="353.6" width="61" height="1.15" rx="0.575" fill="var(--logo-orange)" />
          <rect x="333" y="353.6" width="54" height="1.15" rx="0.575" fill="var(--logo-orange)" />
          <path d={SCRIPT_PATH} fill="var(--logo-orange)" fillRule="evenodd" />
          <path d={NAME_PATH} fill="var(--logo-white)" fillRule="evenodd" />
        </symbol>
      </defs>
    </svg>
  );
}

/** Logo "Rafael Oliveira Luthier" em vetor: nítida em qualquer tamanho. Decorativa (o nome vem do texto ao lado). */
export default function Logo({ className }: LogoPropsType) {
  return (
    <svg className={classNames(styles.logo, className)} viewBox="0 0 480 480" aria-hidden="true" focusable="false">
      <use href={`#${SPRITE_ID}`} />
    </svg>
  );
}
