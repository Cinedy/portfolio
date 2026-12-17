import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import "./globals.css";
import Header from "@/components/header/Header";

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Silje Melling Strandkleiv — Advisor in Innovation & Technology',
  description:
    'Portfolio of Silje Melling Strandkleiv: AI strategy, digital transformation and the projects I have built.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
