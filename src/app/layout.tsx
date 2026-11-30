import type { Metadata } from 'next';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-satoshi',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Local_launchweb — Websites & Apps That Bring You Customers',
  description:
    'High-velocity websites, mobile apps, local SEO, and performance marketing for local businesses. 14-day guaranteed launch. 450+ trusted clients.',
  openGraph: {
    title: 'Local_launchweb',
    description: 'Websites and apps that bring you customers.',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-light-bg text-light-text antialiased`}>
        {children}
        {/* FloatingArchitectWidget will be imported here once built */}
      </body>
    </html>
  );
}
