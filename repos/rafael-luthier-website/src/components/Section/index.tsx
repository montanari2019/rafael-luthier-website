import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type SectionPropsType = Omit<HTMLAttributes<HTMLElement>, 'style'> & {
  /** Remove o respiro de cima (a seção anterior já o entrega). */
  flushTop?: boolean;
};

/** Seção da página com o respiro vertical padrão. */
export default function Section({ flushTop = false, className, ...props }: SectionPropsType) {
  return <section className={classNames(styles.section, flushTop && styles.flushTop, className)} {...props} />;
}
