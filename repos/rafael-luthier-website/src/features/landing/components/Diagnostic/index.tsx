'use client';

import { useState } from 'react';

import { Accent, Button, Container, Icon, Reveal, Section, SectionHead } from '~/components';

import { CONTACT, SERVICES, SIGNALS } from '../../content';
import type { ServiceIdType } from '../../types';

import styles from './styles.module.css';

/** Marque o que está acontecendo: os serviços que costumam resolver acendem ao lado. */
export default function Diagnostic() {
  const [selected, setSelected] = useState<string[]>([]);

  const highlighted = new Set<ServiceIdType>(
    SIGNALS.filter((signal) => selected.includes(signal.id)).flatMap((signal) => signal.services),
  );

  const toggle = (id: string) =>
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return (
    <Section id="diagnostico">
      <Container wrap>
        <SectionHead
          eyebrow="Serviços"
          title={
            <>
              Seu instrumento está <Accent>difícil de tocar?</Accent>
            </>
          }
          lead="Marque o que você tem sentido. Eu mostro por onde o serviço costuma começar, e o diagnóstico de verdade sai na bancada."
        />
        <div className={styles.diagnostic} data-active={selected.length > 0}>
          <Reveal>
            <div className={styles.signals} role="group" aria-label="O que está acontecendo com o seu instrumento">
              {SIGNALS.map((signal) => {
                const checked = selected.includes(signal.id);
                return (
                  <label key={signal.id} className={styles.signal} data-checked={checked}>
                    <input
                      type="checkbox"
                      className={styles.input}
                      checked={checked}
                      onChange={() => toggle(signal.id)}
                      data-testid={`signal-${signal.id}`}
                    />
                    <span className={styles.box}>
                      <Icon name="check" />
                    </span>
                    {signal.label}
                  </label>
                );
              })}
            </div>
            <p className={styles.note}>
              O problema nem sempre é a corda. Tarraxa, nut, assentamento e regulagem entram na conta, por isso eu olho
              o instrumento inteiro.
            </p>
          </Reveal>

          <Reveal className={styles.services}>
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className={styles.service}
                data-highlighted={highlighted.has(service.id)}
                data-testid={`service-${service.id}`}
              >
                <span className={styles.ico}>
                  <Icon name={service.icon} />
                </span>
                <div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceText}>{service.description}</p>
                </div>
                <span className={styles.tag}>Indicado</span>
              </article>
            ))}
            <div className={styles.status} aria-live="polite">
              {selected.length === 0 ? (
                <p>Marque pelo menos um sinal ao lado e veja os serviços que costumam resolver.</p>
              ) : (
                <p>
                  <b className={styles.count}>{selected.length}</b>
                  <b>{selected.length === 1 ? 'sinal marcado.' : 'sinais marcados.'}</b> Os serviços em destaque são o
                  ponto de partida. Me conta isso no WhatsApp e traz o instrumento pra avaliação.
                </p>
              )}
              <Button href={CONTACT.whatsappUrl} icon="chat" className={styles.statusButton} data-testid="diagnostic-whatsapp">
                Pedir avaliação
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
