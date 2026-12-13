import { Pick } from '~/components';

import { TICKER_ITEMS } from '../../content';

import styles from './styles.module.css';

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((item) => (
        <li key={item} className={styles.item}>
          <span>{item}</span>
          <Pick className={styles.pick} />
        </li>
      ))}
    </ul>
  );
}

/** Letreiro com os serviços em resumo. A segunda lista é só a repetição que fecha o loop. */
export default function ServiceTicker() {
  return (
    <section className={styles.ticker} aria-label="Serviços em resumo">
      <div className={styles.track}>
        <TickerList />
        <TickerList hidden />
      </div>
    </section>
  );
}
