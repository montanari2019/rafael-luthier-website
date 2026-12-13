import { Brand, Container } from '~/components';

import { CONTACT } from '../../content';

import styles from './styles.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container wrap>
        <div className={styles.grid}>
          <div>
            <Brand className={styles.brand} />
            <p>
              Regulagem, elétrica, colagens e manutenção de instrumentos de corda em Vilhena e no Cone Sul de Rondônia.
            </p>
          </div>
          <div>
            <h4 className={styles.heading}>Bancada</h4>
            <p>
              {CONTACT.addressLine}
              <br />
              {CONTACT.city}
            </p>
          </div>
          <div>
            <h4 className={styles.heading}>Fale comigo</h4>
            <ul>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener">
                  WhatsApp {CONTACT.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener">
                  Instagram {CONTACT.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className={styles.legal}>Rafael Oliveira Luthier. Protótipo de site por Ikaro Montanari.</p>
      </Container>
    </footer>
  );
}
