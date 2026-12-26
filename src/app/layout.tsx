import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { AppProvider } from '@/context/AppContext';
import { ThemeConfigProvider } from '@/components/ThemeConfigProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeckVault — Personal File & Presentation Platform',
  description: 'Organize PDFs, PPTs, present with timer & notes, and manage to-dos.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Suspense fallback={null}>
          <AntdRegistry>
            <AppProvider>
              <ThemeConfigProvider>{children}</ThemeConfigProvider>
            </AppProvider>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
