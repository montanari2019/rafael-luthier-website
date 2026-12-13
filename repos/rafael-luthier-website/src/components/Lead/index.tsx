import type { HTMLAttributes } from 'react';

import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type LeadPropsType = Omit<HTMLAttributes<HTMLParagraphElement>, 'style'>;

/** Parágrafo de apoio abaixo de um título. */
export default function Lead({ className, ...props }: LeadPropsType) {
  return <p className={classNames(styles.lead, className)} {...props} />;
}
