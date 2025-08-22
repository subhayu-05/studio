
import type {Metadata} from 'next';
import './globals.css';
import { AppProviders } from '@/context/app-providers';
import { Header } from '@/components/common/header';
import { Toaster } from "@/components/ui/toaster";
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Footer } from '@/components/common/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'CareerCompass AI',
  description: 'Find your future with AI-powered career guidance.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-sans antialiased min-h-screen flex flex-col", inter.variable)}>
        <AppProviders>
          <div className="flex w-full flex-grow">
            <Header />
            <div className="flex flex-col flex-grow">
              <main className="flex-grow p-4 md:p-8 overflow-auto h-screen">
                {children}
              </main>
              <Footer />
            </div>
          </div>
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
