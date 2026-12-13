import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type EyebrowPropsType = Omit<HTMLAttributes<HTMLSpanElement>, 'style'>;

/** Assinatura em script que antecede um título. */
export default function Eyebrow({ className, ...props }: EyebrowPropsType) {
  return <span className={classNames(styles.eyebrow, className)} {...props} />;
}
