import './globals.css';
import localFont from 'next/font/local';

const inter = localFont({
  src: '../public/fonts/Inter-Variable.woff2',
  variable: '--font-inter',
});

const playfair = localFont({
  src: '../public/fonts/PlayfairDisplay-Variable.woff2',
  variable: '--font-playfair',
});

const lato = localFont({
  src: [
    {
      path: '../public/fonts/Lato-Light.woff2',
      weight: '300',
    },
    {
      path: '../public/fonts/Lato-Regular.woff2',
      weight: '400',
    },
    {
      path: '../public/fonts/Lato-Bold.woff2',
      weight: '700',
    },
  ],
  variable: '--font-lato',
});

export const metadata = {
  title: 'Serenity Mountain Lodge - Refúgio & Serenidade nas Montanhas',
  description: 'Descubra o Serenity Mountain Lodge, onde o luxo encontra a natureza. Hotel boutique de luxo com experiências inesquecíveis.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt" className={`${inter.variable} ${playfair.variable} ${lato.variable}`}>
      <body className={`${inter.className} font-lato`}>{children}</body>
    </html>
  );
}