import type { IconNameType } from '~/components';

export type ServiceIdType = 'adjustment' | 'electrics' | 'repair' | 'cleaning' | 'parts';

export type ServiceType = {
  id: ServiceIdType;
  icon: IconNameType;
  title: string;
  description: string;
};

export type SignalType = {
  id: string;
  label: string;
  /** Serviços que costumam resolver este sinal. */
  services: ServiceIdType[];
};

export type InstrumentType = {
  name: string;
  /** Quantidade de cordas desenhadas; `pairs` desenha cinco pares (viola caipira). */
  strings: 4 | 6 | 'pairs';
  detail: string;
  description: string;
};

export type StepType = { title: string; description: string };

export type FaqItemType = { question: string; answer: string };

export type NavLinkType = { label: string; href: string };
