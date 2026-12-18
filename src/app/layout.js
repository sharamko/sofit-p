import Header from '@/blocks/Header/Header';
import './styles/globals.scss';

import { Inter_Tight } from 'next/font/google';
import Footer from '@/blocks/Footer/Footer';
import MetaPixel from '@/components/MetaPixel';

const InterTight = Inter_Tight({
  weight: ['400', '500'],
  style: ['normal'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

export const metadata = {
  icons: {
    icon: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <MetaPixel />
      </head>
      <body className={`${InterTight.className}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
