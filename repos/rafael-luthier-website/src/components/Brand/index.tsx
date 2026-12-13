import Image from 'next/image';

import logoMark from '~/assets/logo-mark.webp';
import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type BrandPropsType = {
  className?: string;
};

/** Logo + assinatura "Rafael Oliveira / Luthier". Leva ao início da página. */
export default function Brand({ className }: BrandPropsType) {
  return (
    <a className={classNames(styles.brand, className)} href="#inicio" aria-label="Rafael Oliveira Luthier, início">
      <Image className={styles.logo} src={logoMark} alt="" width={50} height={50} />
      <span className={styles.wordmark}>
        <b className={styles.name}>Rafael Oliveira</b>
        <span className={styles.script}>Luthier</span>
      </span>
    </a>
  );
}
