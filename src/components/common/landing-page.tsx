
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function LandingPage() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">CareerCompass AI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow">
              <Link href="/login?mode=register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="mb-6">
            <Badge>AI-Powered Career Guidance</Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 leading-tight">
            Discover Your Perfect Career Path
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Stop guessing about your future. CareerCompass AI uses a holistic approach, combining your personality, skills, and interests to illuminate the best career opportunities for you.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto text-lg py-7 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow">
              <Link href="/login?mode=register">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-lg py-7 px-8">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </section>

        <section className="relative container mx-auto px-4">
            <div className="relative mx-auto max-w-6xl w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border-8 border-primary/10">
                <Image
                    src="https://placehold.co/1200x675.png"
                    alt="CareerCompass AI Dashboard Preview"
                    layout="fill"
                    objectFit="cover"
                    className="bg-muted"
                    data-ai-hint="dashboard professional"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0"></div>
            </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-24 sm:py-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">How It Works</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              A simple, three-step process to unlock your future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
            <FeatureCard
              icon={<Sparkles className="w-10 h-10 text-accent" />}
              title="1. Comprehensive Assessment"
              description="We go beyond grades, analyzing your personality (MBTI), interests, and financial situation to build a complete profile."
            />
            <FeatureCard
              icon={<Compass className="w-10 h-10 text-accent" />}
              title="2. AI-Powered Suggestions"
              description="Our advanced AI generates personalized career pathways, including both traditional and unconventional options you may have never considered."
            />
            <FeatureCard
              icon={<ArrowRight className="w-10 h-10 text-accent" />}
              title="3. Actionable Roadmap"
              description="Receive a clear, step-by-step plan with recommended courses, scholarships, and special offers to kickstart your journey."
            />
          </div>
        </section>
      </main>

      <footer className="border-t bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {year} CareerCompass AI. All Rights Reserved.</p>
           <div className="flex gap-x-4">
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            </div>
        </div>
      </footer>
    </div>
  );
}

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-6 bg-card/50 rounded-xl shadow-lg flex flex-col items-center">
    <div className="p-4 bg-accent/10 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-accent/10 text-accent border border-accent/20">
    {children}
  </span>
)
