'use client';

import { useSyncExternalStore } from 'react';

import Icon from '~/components/Icon';

import styles from './styles.module.css';

type ThemeType = 'dark' | 'light';

const STORAGE_KEY = 'theme';

// O tema vive em `data-theme` no <html> (definido antes da hidratação por um script no layout).
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getSnapshot = (): ThemeType => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const getServerSnapshot = (): ThemeType => 'dark';

function applyTheme(theme: ThemeType) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* armazenamento indisponível: o tema vale só nesta visita */
  }
}

/** Alternância claro/escuro. Persiste a escolha em localStorage. */
export default function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className={styles.switch} role="radiogroup" aria-label="Tema">
      <label className={styles.option} title="Tema escuro">
        <input
          type="radio"
          name="theme"
          className={styles.input}
          checked={theme === 'dark'}
          onChange={() => applyTheme('dark')}
          aria-label="Tema escuro"
          data-testid="theme-dark"
        />
        <Icon name="moon" />
      </label>
      <label className={styles.option} title="Tema claro">
        <input
          type="radio"
          name="theme"
          className={styles.input}
          checked={theme === 'light'}
          onChange={() => applyTheme('light')}
          aria-label="Tema claro"
          data-testid="theme-light"
        />
        <Icon name="sun" />
      </label>
    </div>
  );
}
