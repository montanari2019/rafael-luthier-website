'use client';

import { useEffect, useState } from 'react';

import { glassStyles, Icon, ThemeSwitch } from '~/components';
import classNames from '~/utils/classNames';

import { CONTACT, NAV_LINKS } from '../../content';

import styles from './styles.module.css';

/** Cápsula de vidro fixa: pedido de orçamento + menu que expande. No celular fica embaixo, na área do polegar. */
export default function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" className={styles.veil} data-open={open} onClick={close} tabIndex={-1} aria-hidden="true" />
      <div className={classNames(styles.capsule, glassStyles.glass)} data-open={open} data-testid="navigation">
        <div className={styles.bar}>
          <a className={styles.cta} href={CONTACT.whatsappUrl} target="_blank" rel="noopener" data-testid="navigation-cta">
            <Icon name="chat" />
            <span>Pedir orçamento</span>
          </a>
          <button
            type="button"
            className={styles.menu}
            aria-expanded={open}
            aria-controls="menu-panel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
            data-testid="navigation-toggle"
          >
            <i />
            <i />
          </button>
        </div>
        <div className={styles.panel} id="menu-panel" inert={!open}>
          <div>
            <nav className={styles.links} aria-label="Principal">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className={styles.footer}>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener">
                <Icon name="instagram" />
                Instagram
              </a>
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
