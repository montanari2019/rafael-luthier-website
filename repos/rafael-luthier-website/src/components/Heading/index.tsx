import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type HeadingPropsType = Omit<HTMLAttributes<HTMLHeadingElement>, 'style'> & {
  /** Elemento semântico do título. */
  as?: 'h1' | 'h2' | 'h3';
  /** Escala visual, independente do nível semântico. */
  size?: 'display' | 'h2';
};

/** Título condensado em caixa alta (fonte de display da marca). */
export default function Heading({ as: Tag = 'h2', size = 'h2', className, ...props }: HeadingPropsType) {
  return <Tag className={classNames(styles.heading, styles[size], className)} {...props} />;
}
