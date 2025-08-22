import type {Metadata} from 'next';
import './globals.css';
import { AppProviders } from '@/context/app-providers';
import { Header } from '@/components/common/header';
import { Toaster } from "@/components/ui/toaster";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"></link>
      </head>
      <body className="font-body antialiased min-h-screen flex bg-transparent">
        <AppProviders>
          <div className="flex w-full">
            <Header />
            <main className="flex-grow p-4 md:p-8 overflow-auto h-screen">
              {children}
            </main>
          </div>
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}