import { Button } from '~/components';

import { CONTACT } from '../../content';

import styles from './styles.module.css';

/** Chamada final: bloco laranja, texto preto (como o "R" do logo). */
export default function FinalCta() {
  return (
    <section className={styles.cta} id="orcamento">
      <i className={styles.stripes} aria-hidden="true" />
      <p className={styles.script}>Bora tocar?</p>
      <h2 className={styles.title}>Traga seu instrumento pra bancada.</h2>
      <p className={styles.text}>Solicite seu orçamento pelo WhatsApp e combine a avaliação.</p>
      <div className={styles.actions}>
        <Button href={CONTACT.whatsappUrl} size="lg" variant="dark" icon="chat" data-testid="final-whatsapp">
          Pedir orçamento
        </Button>
        <Button href={CONTACT.instagramUrl} size="lg" variant="glass" icon="instagram" data-testid="final-instagram">
          Ver o Instagram
        </Button>
      </div>
      <p className={styles.sign}>Cuidado, técnica e paixão em cada detalhe.</p>
    </section>
  );
}
