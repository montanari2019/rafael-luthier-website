import Image from 'next/image';

import logo from '~/assets/logo.webp';
import { Accent, Button, Container, Eyebrow, Heading, Icon, Lead } from '~/components';
import classNames from '~/utils/classNames';

import { CONTACT } from '../../content';
import TuningScene from '../TuningScene';

import styles from './styles.module.css';

const SEAL_TEXT = 'CUIDADO • TÉCNICA • PAIXÃO EM CADA DETALHE • CUIDADO • TÉCNICA • PAIXÃO EM CADA DETALHE •';

export default function Hero() {
  return (
    <section className={styles.hero} id="inicio">
      <Container wrap className={styles.grid}>
        <div>
          <Eyebrow className={styles.enter}>Luthier em Vilhena/RO</Eyebrow>
          <Heading as="h1" size="display" className={classNames(styles.title, styles.enter, styles.delay1)}>
            Seu instrumento confortável e <Accent>pronto pra tocar.</Accent>
          </Heading>
          <Lead className={classNames(styles.enter, styles.delay2)}>
            Regulagem, elétrica, colagens e manutenção de violões, guitarras, contrabaixos e violas caipira. Cada
            instrumento é avaliado na minha bancada, respeitando o jeito dele e o jeito que você toca.
          </Lead>
          <div className={classNames(styles.actions, styles.enter, styles.delay3)}>
            <Button href={CONTACT.whatsappUrl} size="lg" icon="chat" data-testid="hero-whatsapp">
              Pedir orçamento no WhatsApp
            </Button>
            <Button href="#diagnostico" size="lg" variant="plain" data-testid="hero-services">
              Ver serviços
            </Button>
          </div>
          <p className={classNames(styles.place, styles.enter, styles.delay4)}>
            <Icon name="pin" />
            {CONTACT.addressLine}, {CONTACT.city}
          </p>
        </div>
        <div className={styles.disc} aria-hidden="true">
          <svg className={styles.seal} viewBox="0 0 400 400">
            <defs>
              <path id="seal-circle" d="M200,200 m-186,0 a186,186 0 1,1 372,0 a186,186 0 1,1 -372,0" />
            </defs>
            <g className={styles.spin}>
              <text>
                <textPath href="#seal-circle" textLength="1150" lengthAdjust="spacing">
                  {SEAL_TEXT}
                </textPath>
              </text>
            </g>
          </svg>
          <Image className={styles.logo} src={logo} alt="" width={480} height={480} sizes="352px" priority />
        </div>
      </Container>

      <Container wrap className={classNames(styles.tuning, styles.enter, styles.delay5)}>
        <TuningScene />
      </Container>
    </section>
  );
}
