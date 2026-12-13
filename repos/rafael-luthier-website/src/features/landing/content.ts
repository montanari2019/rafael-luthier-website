import type { FaqItemType, InstrumentType, NavLinkType, ServiceType, SignalType, StepType } from './types';

// Contatos tirados do Instagram (out/2026): CONFIRMAR com o cliente antes de publicar.
const WHATSAPP_MESSAGE = 'Olá, Rafael! Quero um orçamento para o meu instrumento.';

export const CONTACT = {
  whatsappUrl: `https://wa.me/5569993253629?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  whatsappLabel: '(69) 99325-3629',
  instagramUrl: 'https://www.instagram.com/rafaeloliveiraluthier/',
  instagramHandle: '@rafaeloliveiraluthier',
  addressLine: 'Av. Juracy Corrêa Müller, 5393',
  city: 'Vilhena-RO',
} as const;

export const DEVELOPER = {
  name: 'Ikaro Montanari',
  whatsappUrl: 'https://wa.me/5569993569547',
  whatsappLabel: '(69) 99356-9547',
  instagramUrl: 'https://www.instagram.com/ikaro.montanari/',
  instagramHandle: '@ikaro.montanari',
} as const;

export const NAV_LINKS: NavLinkType[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#diagnostico' },
  { label: 'Instrumentos', href: '#instrumentos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Reparos', href: '#reparos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const TICKER_ITEMS = ['Regulagem', 'Elétrica e blindagem', 'Colagens', 'Limpeza', 'Trastes e tarraxas', 'Cordas'];

export const SERVICES: ServiceType[] = [
  {
    id: 'adjustment',
    icon: 'wrench',
    title: 'Regulagem completa',
    description: 'Ação, altura das cordas, tensor, oitavas, nut e estabilidade da afinação.',
  },
  {
    id: 'electrics',
    icon: 'bolt',
    title: 'Elétrica e blindagem',
    description: 'Captadores, potenciômetros, chaves e aquele ruído que ninguém merece.',
  },
  {
    id: 'repair',
    icon: 'wood',
    title: 'Colagens e reparos',
    description: 'Headstock quebrado, rachaduras, peças descoladas e recuperação de acabamento.',
  },
  {
    id: 'cleaning',
    icon: 'sparkle',
    title: 'Limpeza e manutenção',
    description: 'Escala, trastes e ferragens limpos pra voltar a tocar como novo.',
  },
  {
    id: 'parts',
    icon: 'tuner',
    title: 'Troca de componentes',
    description: 'Tarraxas, trastes, cordas e pontes.',
  },
];

export const SIGNALS: SignalType[] = [
  { id: 'high-action', label: 'Cordas altas, o dedo dói pra apertar', services: ['adjustment'] },
  { id: 'fret-buzz', label: 'Trasteja ou zumbe em algumas notas', services: ['adjustment', 'parts'] },
  { id: 'tuning-drift', label: 'Não segura a afinação', services: ['adjustment', 'parts'] },
  { id: 'intonation', label: 'Afina solta e desafina lá no alto do braço', services: ['adjustment'] },
  { id: 'crackle', label: 'Chia ao girar o volume ou o som falha', services: ['electrics'] },
  { id: 'noise', label: 'Ruído que some quando encosto nas cordas', services: ['electrics'] },
  { id: 'broken', label: 'Rachou, quebrou ou descolou', services: ['repair'] },
  { id: 'neglected', label: 'Ficou parado, sujo ou com cordas oxidadas', services: ['cleaning', 'parts'] },
];

export const INSTRUMENTS: InstrumentType[] = [
  { name: 'Violão aço', strings: 6, detail: '6 cordas', description: 'Folk, cutaway e eletroacústico.' },
  { name: 'Violão nylon', strings: 6, detail: '6 cordas', description: 'Clássico, popular e eletroacústico.' },
  { name: 'Guitarra', strings: 6, detail: '6 cordas', description: 'Strato, Tele, Les Paul e companhia.' },
  { name: 'Contrabaixo', strings: 4, detail: '4 ou 5 cordas', description: 'Ativo ou passivo.' },
  { name: 'Viola caipira', strings: 'pairs', detail: '10 cordas', description: 'Cinco pares, regulados um a um.' },
];

export const STEPS: StepType[] = [
  { title: 'Chama no WhatsApp', description: 'Conta o que o instrumento está fazendo. Se der, manda uma foto ou um vídeo.' },
  { title: 'Avaliação na bancada', description: 'Olho o instrumento inteiro: braço, trastes, nut, tarraxas e elétrica.' },
  { title: 'Diagnóstico e orçamento', description: 'Explico o que encontrei e passo o orçamento antes de começar o serviço.' },
  { title: 'Pronto pra tocar', description: 'Você retira o instrumento regulado, testado e confortável na mão.' },
];

export const REPAIR_POINTS = [
  'Avaliação da quebra antes de qualquer promessa',
  'Colagem estrutural com o tempo de cura que a madeira pede',
  'Recuperação do acabamento e nova regulagem no final',
];

export const FAQ: FaqItemType[] = [
  {
    question: 'Quanto custa uma regulagem?',
    answer:
      'Depende do instrumento e do estado em que ele chega. Por isso o orçamento é individual, feito depois da avaliação. Manda uma foto no WhatsApp que eu já te dou uma ideia.',
  },
  {
    question: 'Trocar a corda não resolve?',
    answer:
      'Às vezes resolve. Mas quando a afinação não segura ou o instrumento trasteja, o problema pode estar na tarraxa, no nut, no assentamento das cordas ou na regulagem. Na bancada eu descubro qual é.',
  },
  {
    question: 'Quanto tempo ele fica na bancada?',
    answer:
      'Depende do serviço e das peças. Colagem, por exemplo, tem tempo de cura que não dá pra apressar. O prazo é combinado junto com o orçamento.',
  },
  {
    question: '“Mas não dá pra fazer mais barato?”',
    answer:
      'Dá pra fazer rápido e barato várias vezes. Feito com técnica, peça certa e tempo respeitado, você faz uma vez só. O orçamento sempre explica o que está incluso.',
  },
  {
    question: 'Onde fica a bancada?',
    answer: `${CONTACT.addressLine}, ${CONTACT.city}. O atendimento é presencial, na bancada. Combina o horário pelo WhatsApp antes de vir.`,
  },
];
