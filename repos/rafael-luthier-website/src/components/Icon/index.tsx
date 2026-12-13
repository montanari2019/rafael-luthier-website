import type { ReactNode, SVGAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type IconNameType =
  | 'chat'
  | 'pin'
  | 'plus'
  | 'check'
  | 'sun'
  | 'moon'
  | 'instagram'
  | 'wrench'
  | 'bolt'
  | 'wood'
  | 'sparkle'
  | 'tuner';

const PATHS: Record<IconNameType, ReactNode> = {
  chat: (
    <>
      <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6z" />
      <path d="M9 10.5h6M9 13.5h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M5 12.5 10 17.5 19 7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6l-1.4 1.4-1.3-1.3-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9-1.3-1.3L15.4 7z" />
      <path d="M14.7 6.3 17 4a4 4 0 0 1 3 3l-2.3 2.3" />
    </>
  ),
  bolt: <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" />,
  wood: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 10.5c2 1 4-1 6 0s3 1 4 .5M7 13.5c2 1 3-.5 5 .2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M12 8.5 13.2 10.8 15.5 12 13.2 13.2 12 15.5 10.8 13.2 8.5 12 10.8 10.8z" />
    </>
  ),
  tuner: (
    <>
      <circle cx="9" cy="12" r="3.5" />
      <path d="M12.5 12H20" />
      <path d="M17 9.5v5M20 10v4" />
      <path d="M9 4.5v4M9 15.5v4" />
    </>
  ),
};

export type IconPropsType = Omit<SVGAttributes<SVGSVGElement>, 'style' | 'viewBox'> & {
  name: IconNameType;
};

/** Ícone vetorial inline (SVG). Decorativo por padrão; passe `aria-label` para torná-lo semântico. */
export default function Icon({ name, className, ...props }: IconPropsType) {
  const decorative = props['aria-label'] === undefined;
  return (
    <svg
      viewBox="0 0 24 24"
      className={classNames(styles.icon, className)}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
