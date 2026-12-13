import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type RevealPropsType = Omit<HTMLAttributes<HTMLElement>, 'style'> & {
  as?: 'div' | 'ul' | 'li' | 'p';
};

/** Aparece conforme entra na tela (CSS scroll-driven). Sem suporte do navegador, fica estático. */
export default function Reveal({ as: Tag = 'div', className, ...props }: RevealPropsType) {
  return <Tag className={classNames(styles.reveal, className)} {...(props as HTMLAttributes<HTMLElement>)} />;
}
