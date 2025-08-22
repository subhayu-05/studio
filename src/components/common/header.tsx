'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/careers', label: 'Careers' },
  { href: '/chatbot', label: 'ChatBot' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn('flex items-center gap-4', className)}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            pathname === item.href ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <Compass className="h-6 w-6 text-primary" />
          <span className="font-bold">CareerCompass AI</span>
        </Link>
        
        <div className="hidden md:flex flex-grow items-center">
          <NavLinks />
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild className="hidden md:inline-flex">
            <Link href="/get-started">Get Started</Link>
          </Button>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="p-4">
                  <Link href="/" className="mr-6 flex items-center gap-2 mb-8">
                    <Compass className="h-6 w-6 text-primary" />
                    <span className="font-bold">CareerCompass AI</span>
                  </Link>
                  <div className="flex flex-col gap-4">
                    <NavLinks className="flex-col !items-start" />
                    <Button asChild className="w-full mt-4">
                      <Link href="/get-started">Get Started</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
