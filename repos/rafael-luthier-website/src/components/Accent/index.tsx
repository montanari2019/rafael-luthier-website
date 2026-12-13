import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type AccentPropsType = Omit<HTMLAttributes<HTMLSpanElement>, 'style'>;

/** Palavra-chave em laranja dentro de um título. */
export default function Accent({ className, ...props }: AccentPropsType) {
  return <span className={classNames(styles.accent, className)} {...props} />;
}
