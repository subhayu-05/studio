
'use client';

import { Button } from '@/components/ui/button';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Compass className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold">CareerCompass AI</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow">
            <Link href="/login">Register</Link>
          </Button>
        </nav>
      </header>
      
      <main className="flex-grow flex items-center">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block bg-accent/10 text-accent font-semibold px-4 py-1 rounded-full text-sm mb-4">
              <Sparkles className="inline-block w-4 h-4 mr-2" />
              Powered by Generative AI
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 leading-tight">
              Discover the Career That's Truly You.
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              Stop guessing. Start knowing. CareerCompass AI uses a holistic approach, blending personality, skills, and passions to illuminate your ideal career path.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="text-lg font-semibold bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Link href="/login">
                  Find Your Path Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-muted-foreground">
         <p>&copy; {new Date().getFullYear()} CareerCompass AI. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
