import type { SVGAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type PickPropsType = Omit<SVGAttributes<SVGSVGElement>, 'style' | 'viewBox'>;

/** Palheta (marca do letreiro e dos passos). Preenchida com `currentColor`; o pai pode trocar o `fill`. */
export default function Pick({ className, ...props }: PickPropsType) {
  return (
    <svg viewBox="0 0 64 64" className={classNames(styles.pick, className)} aria-hidden="true" {...props}>
      <path d="M32 3C51 3 61 10 61 21c0 15-17 33-29 40C20 54 3 36 3 21 3 10 13 3 32 3z" />
    </svg>
  );
}
