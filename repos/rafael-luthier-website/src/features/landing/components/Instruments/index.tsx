import { Accent, Container, Reveal, Section, SectionHead } from '~/components';

import { INSTRUMENTS } from '../../content';

import styles from './styles.module.css';

export default function Instruments() {
  return (
    <Section id="instrumentos" flushTop>
      <Container wrap>
        <SectionHead
          eyebrow="Instrumentos"
          title={
            <>
              Do ponteio ao <Accent>slap.</Accent>
            </>
          }
        />
        <Reveal as="ul" className={styles.list}>
          {INSTRUMENTS.map((instrument) => (
            <li key={instrument.name} className={styles.row}>
              <span className={styles.name}>{instrument.name}</span>
              <span className={styles.strings} data-strings={instrument.strings} aria-hidden="true" />
              <span className={styles.info}>
                <b>{instrument.detail}</b>
                {instrument.description}
              </span>
            </li>
          ))}
        </Reveal>
        <Reveal as="p" className={styles.brands}>
          Condor, Washburn, Giannini, GTR, Les Paul, Benson, Tagima e Fender já passaram pela bancada.
        </Reveal>
      </Container>
    </Section>
  );
}
