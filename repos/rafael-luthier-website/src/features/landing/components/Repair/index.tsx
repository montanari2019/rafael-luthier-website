import { Accent, Container, Eyebrow, Heading, Icon, Lead, Reveal } from '~/components';

import { REPAIR_POINTS } from '../../content';
import HeadstockScene from '../HeadstockScene';

import styles from './styles.module.css';

/** "Quebrou. Mas não era o fim." A colagem do headstock acontece na animação ao lado. */
export default function Repair() {
  return (
    <section className={styles.repair} id="reparos">
      <Container wrap>
        <Reveal className={styles.grid}>
          <div>
            <Eyebrow>Reparos estruturais</Eyebrow>
            <Heading size="display" className={styles.title}>
              Quebrou.
              <br />
              <Accent>
                Mas não
                <br />
                era o fim.
              </Accent>
            </Heading>
            <Lead className={styles.lead}>
              Headstock quebrado parece o fim da linha. Com a colagem certa, o tempo de cura respeitado e o acabamento
              recuperado, o instrumento volta a tocar firme.
            </Lead>
            <ul className={styles.points}>
              {REPAIR_POINTS.map((point) => (
                <li key={point}>
                  <Icon name="check" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <HeadstockScene />
        </Reveal>
      </Container>
    </section>
  );
}
