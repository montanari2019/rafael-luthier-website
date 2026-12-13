import { Brand, Container } from '~/components';

import Navigation from '../Navigation';

import styles from './styles.module.css';

/** Marca solta no topo + cápsula de navegação fixa + véu de blur que aparece ao rolar. */
export default function SiteHeader() {
  return (
    <>
      <div className={styles.edge} aria-hidden="true" />
      <header className={styles.top}>
        <Container wrap>
          <Brand />
        </Container>
      </header>
      <Navigation />
    </>
  );
}
