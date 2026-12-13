import type { ReactNode } from 'react';

import Eyebrow from '~/components/Eyebrow';
import Heading from '~/components/Heading';
import Lead from '~/components/Lead';
import Reveal from '~/components/Reveal';
import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type SectionHeadPropsType = {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  /** Sem espaço abaixo (cabeçalho ao lado do conteúdo). */
  flush?: boolean;
};

/** Cabeçalho de seção: assinatura em script, título e texto de apoio. */
export default function SectionHead({ eyebrow, title, lead, flush = false }: SectionHeadPropsType) {
  return (
    <Reveal className={classNames(styles.head, flush && styles.flush)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{title}</Heading>
      {lead && <Lead className={styles.lead}>{lead}</Lead>}
    </Reveal>
  );
}
