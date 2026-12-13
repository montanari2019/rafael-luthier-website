import { Accent, Container, Pick, Reveal, Section, SectionHead } from '~/components';

import { STEPS } from '../../content';

import styles from './styles.module.css';

export default function Steps() {
  return (
    <Section id="como-funciona" flushTop>
      <Container wrap>
        <SectionHead
          eyebrow="Como funciona"
          title={
            <>
              Do WhatsApp à <Accent>bancada.</Accent>
            </>
          }
        />
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} className={styles.step}>
              <span className={styles.pick}>
                <Pick />
                <span>{index + 1}</span>
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
