import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Crônicas da Guerra', template: '%s | Crônicas da Guerra' },
  description: 'História, memória e documentação da Primeira e Segunda Guerra Mundial.',
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
