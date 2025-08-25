import './globals.css';
import { Inter, Playfair_Display, Lato } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair'
});
const lato = Lato({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato'
});

export const metadata = {
  title: 'Serenity Mountain Lodge - Refúgio & Serenidade nas Montanhas',
  description: 'Descubra o Serenity Mountain Lodge, onde o luxo encontra a natureza. Hotel boutique de luxo com experiências inesquecíveis.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt" className={`${playfair.variable} ${lato.variable}`}>
      <body className={`${inter.className} font-lato`}>{children}</body>
    </html>
  );
}