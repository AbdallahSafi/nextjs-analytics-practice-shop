import type { Metadata } from 'next';
import { GoogleTagManager } from '@next/third-parties/google';
import './globals.css';
import { CartProvider } from '@/app/context/CartContext';
import { Header } from '@/app/components/Header';

export const metadata: Metadata = {
  title: 'Analytics Practice Shop',
  description: 'A demo shop for practicing web analytics with GTM and GA4',
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || '';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="flex flex-col min-h-screen">
        <CartProvider>
          <Header />

          <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
            {children}
          </main>

          <footer className="bg-gray-800 text-white text-center py-6 mt-auto">
            <p>&copy; 2025 Analytics Practice Shop. Built with Next.js.</p>
          </footer>
        </CartProvider>

        {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      </body>
    </html>
  );
}

