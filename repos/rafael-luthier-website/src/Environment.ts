// Único ponto de acesso a variáveis de ambiente. Só `NEXT_PUBLIC_*` chega ao navegador.
const Environment = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? '',
};

export default Environment;
