import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Roboto } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingActions } from '@/components/common/FloatingActions';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { siteInfo } from '@/data/siteData';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${siteInfo.brandName}, Kurnool`,
    template: `%s | ${siteInfo.brandName}`,
  },
  description: siteInfo.disclosure,
  icons: {
    icon: '/images/branding/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${roboto.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface antialiased">
        <ScrollProgress />
        <SiteHeader />
        <main className="flex-1 pt-[79px]">{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
