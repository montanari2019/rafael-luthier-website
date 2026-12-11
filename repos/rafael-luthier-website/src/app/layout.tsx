import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Rafael Oliveira · Luthier em Vilhena-RO',
  description: 'Regulagem, elétrica, colagens e manutenção de violões, guitarras, contrabaixos e violas caipira em Vilhena-RO.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
