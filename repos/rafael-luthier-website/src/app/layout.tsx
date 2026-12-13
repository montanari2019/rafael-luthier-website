import type { Metadata, Viewport } from 'next';
import { Anton, Kaushan_Script, Montserrat } from 'next/font/google';

import { LogoSprite, SkipLink } from '~/components';

import './globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const montserrat = Montserrat({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});
const kaushan = Kaushan_Script({ weight: '400', subsets: ['latin'], variable: '--font-kaushan', display: 'swap' });

const DESCRIPTION =
  'Regulagem, elétrica, colagens e manutenção de violões, guitarras, contrabaixos e violas caipira em Vilhena-RO. Seu instrumento confortável e pronto pra tocar.';

export const metadata: Metadata = {
  title: 'Rafael Oliveira · Luthier em Vilhena-RO',
  description: DESCRIPTION,
  openGraph: {
    title: 'Rafael Oliveira · Luthier em Vilhena-RO',
    description: DESCRIPTION,
    locale: 'pt_BR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  colorScheme: 'dark light',
};

// Aplica o tema salvo antes da hidratação, para não piscar o tema errado.
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${montserrat.variable} ${kaushan.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <SkipLink />
        <LogoSprite />
        {children}
      </body>
    </html>
  );
}
