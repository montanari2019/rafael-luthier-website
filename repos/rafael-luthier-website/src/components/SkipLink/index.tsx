import styles from './styles.module.css';

/** Primeiro foco da página: pula para o conteúdo principal. */
export default function SkipLink() {
  return (
    <a className={styles.skip} href="#main">
      Pular para o conteúdo
    </a>
  );
}
