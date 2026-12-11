import { Container } from '~/components';

import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.page}>
      <Container wrap>
        <h1 className={styles.title}>Rafael Oliveira · Luthier</h1>
        <p className={styles.lead}>Base do website pronta.</p>
      </Container>
    </main>
  );
}
