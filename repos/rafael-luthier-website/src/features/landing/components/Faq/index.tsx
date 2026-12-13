import { Accent, Container, Icon, Reveal, Section, SectionHead } from '~/components';

import { FAQ } from '../../content';

import styles from './styles.module.css';

export default function Faq() {
  return (
    <Section id="duvidas" flushTop>
      <Container wrap className={styles.grid}>
        <SectionHead
          eyebrow="Dúvidas"
          title={
            <>
              Pergunta <Accent>de músico.</Accent>
            </>
          }
          lead="Se a sua não estiver aqui, chama no WhatsApp."
          flush
        />
        <Reveal className={styles.list}>
          {FAQ.map((item, index) => (
            <details key={item.question} className={styles.item} name="duvidas" data-testid={`faq-${index + 1}`}>
              <summary>
                {item.question}
                <Icon name="plus" />
              </summary>
              <p className={styles.body}>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
