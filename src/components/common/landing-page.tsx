
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { AsFeaturedIn } from './as-featured-in';

const useScrollAnimation = () => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            const elements = ref.current.querySelectorAll('.animate-on-scroll');
            elements.forEach(el => observer.observe(el));
        }

        return () => {
            if (ref.current) {
                const elements = ref.current.querySelectorAll('.animate-on-scroll');
                elements.forEach(el => observer.unobserve(el));
            }
        };
    }, []);

    return ref;
};


export function LandingPage() {
    const scrollRef = useScrollAnimation();

  return (
    <div className="flex flex-col min-h-screen bg-background" ref={scrollRef as React.RefObject<HTMLDivElement>}>
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-20 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 3.5C9.09644 3.5 3.5 9.09644 3.5 16C3.5 22.9036 9.09644 28.5 16 28.5C22.9036 28.5 28.5 22.9036 28.5 16C28.5 9.09644 22.9036 3.5 16 3.5Z" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 3.5V28.5" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M25.8516 10.4492C22.2516 12.9242 18.5266 14.7742 16.0016 15.9992C13.4766 14.7742 9.75156 12.9242 6.15156 10.4492" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M25.8516 21.5508C22.2516 19.0758 18.5266 17.2258 16.0016 16.0008C13.4766 17.2258 9.75156 19.0758 6.15156 21.5508" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-bold text-xl">CareerCompass AI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="group bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300">
              <Link href="/login?mode=register">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 py-24 sm:py-32 text-center animate-on-scroll">
          <Badge>Unlock Your Potential</Badge>
          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 leading-tight">
            Discover Your Perfect Career Path
          </h1>
          <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Stop guessing about your future. CareerCompass AI uses a holistic approach, combining your personality, skills, and interests to illuminate the best career opportunities for you.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="group w-full sm:w-auto text-lg py-7 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow">
              <Link href="/login?mode=register">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 animate-on-scroll" style={{animationDelay: '0.2s'}}>
            <div className="relative mx-auto max-w-6xl w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/10 bg-muted">
                <Image
                    src="https://placehold.co/1200x675.png"
                    alt="An illustration of a person contemplating various career paths extending into the horizon"
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="career crossroads future"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-24 sm:py-40">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">How It Works</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              A simple, three-step process to unlock your future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
            <FeatureCard
              icon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 6C13.66 6 15 7.34 15 9C15 10.66 13.66 12 12 12C10.34 12 9 10.66 9 9C9 7.34 10.34 6 12 6ZM12 20C9.5 20 7.5 18.5 6 16.5C7.5 15 10.5 14 12 14C13.5 14 16.5 15 18 16.5C16.5 18.5 14.5 20 12 20Z" fill="currentColor"/>
                    <path d="M12.5 8.5H11.5V10.5H9.5V11.5H11.5V13.5H12.5V11.5H14.5V10.5H12.5V8.5Z" fill="hsl(var(--background))"/>
                </svg>
              }
              title="1. Comprehensive Assessment"
              description="We go beyond grades, analyzing your personality (MBTI), interests, and financial situation to build a complete profile."
              animationDelay="0.1s"
            />
            <FeatureCard
               icon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              }
              title="2. AI-Powered Suggestions"
              description="Our advanced AI generates personalized career pathways, including both traditional and unconventional options you may have never considered."
              animationDelay="0.2s"
            />
            <FeatureCard
              icon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M4 4H8V8H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4 16H8V20H4V16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 4H20V8H16V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 6H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 18H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              title="3. Actionable Roadmap"
              description="Receive a clear, step-by-step plan with recommended courses, scholarships, and special offers to kickstart your journey."
              animationDelay="0.3s"
            />
          </div>
        </section>

        <section className="bg-muted/50 py-24 sm:py-32">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-16 animate-on-scroll">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Trusted by Students Everywhere</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Hear what our early users have to say about their journey with us.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                   <TestimonialCard
                     quote="CareerCompass AI was a game-changer. I went from completely lost to having a clear 5-year plan that actually excites me. I can't recommend it enough!"
                     name="Priya Sharma"
                     role="Recent Graduate"
                     avatarUrl="https://placehold.co/100x100.png"
                     animationDelay="0.1s"
                     />
                    <TestimonialCard
                     quote="I was skeptical about an AI telling me what to do, but the suggestions were surprisingly insightful and aligned perfectly with my personality test results."
                     name="Alex Chen"
                     role="University Student"
                     avatarUrl="https://placehold.co/100x100.png"
                     animationDelay="0.2s"
                     />
                    <TestimonialCard
                     quote="The unconventional career options were my favorite part. It opened my eyes to possibilities I never would have considered on my own. Truly invaluable."
                     name="Samuel Jones"
                     role="Young Professional"
                     avatarUrl="https://placehold.co/100x100.png"
                     animationDelay="0.3s"
                     />
                </div>
            </div>
        </section>
        
        <AsFeaturedIn />

      </main>

      <footer className="border-t bg-card">
        <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <Link href="/" className="flex items-center justify-center md:justify-start gap-2">
                        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 3.5C9.09644 3.5 3.5 9.09644 3.5 16C3.5 22.9036 9.09644 28.5 16 28.5C22.9036 28.5 28.5 22.9036 28.5 16C28.5 9.09644 22.9036 3.5 16 3.5Z" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 3.5V28.5" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M25.8516 10.4492C22.2516 12.9242 18.5266 14.7742 16.0016 15.9992C13.4766 14.7742 9.75156 12.9242 6.15156 10.4492" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M25.8516 21.5508C22.2516 19.0758 18.5266 17.2258 16.0016 16.0008C13.4766 17.2258 9.75156 19.0758 6.15156 21.5508" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className="font-bold text-lg">CareerCompass AI</span>
                    </Link>
                    <p className="mt-2 text-muted-foreground text-sm">&copy; {new Date().getFullYear()} CareerCompass AI. All rights reserved.</p>
                </div>
                 <div className="flex gap-x-6 text-muted-foreground">
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                    <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
                    <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                </div>
                 <div className="flex items-center gap-4">
                    <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors"><Twitter /></Link>
                    <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin /></Link>
                 </div>
            </div>
        </div>
      </footer>
    </div>
  );
}

const FeatureCard = ({ icon, title, description, animationDelay }: { icon: React.ReactNode, title: string, description: string, animationDelay?: string }) => (
  <div className="p-8 bg-card rounded-xl shadow-lg flex flex-col items-center transition-transform duration-300 hover:-translate-y-2 animate-on-scroll" style={{animationDelay}}>
    <div className="p-4 bg-accent/10 rounded-full mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const TestimonialCard = ({ quote, name, role, avatarUrl, animationDelay }: { quote: string, name: string, role: string, avatarUrl: string, animationDelay?: string }) => (
    <div className="bg-card p-8 rounded-xl shadow-lg flex flex-col h-full animate-on-scroll" style={{animationDelay}}>
        <p className="text-muted-foreground italic flex-grow">"{quote}"</p>
        <div className="flex items-center mt-6">
            <Image src={avatarUrl} alt={name} width={48} height={48} className="rounded-full" data-ai-hint="person face" />
            <div className="ml-4">
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
            </div>
        </div>
    </div>
);


const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
    {children}
  </span>
)
