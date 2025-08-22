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

function NavLinks({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex flex-col gap-2", isMobile ? "items-start" : "items-stretch")}>
      {navItems.map((item) => (
        <Button
          key={item.href}
          asChild
          variant={pathname === item.href ? "secondary" : "ghost"}
          className="justify-start"
        >
          <Link
            href={item.href}
          >
            {item.label}
          </Link>
        </Button>
      ))}
    </nav>
  );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 border-r bg-background p-4 gap-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
          <Compass className="h-6 w-6 text-primary" />
          <span>CareerCompass AI</span>
        </Link>
        <NavLinks />
        <div className="mt-auto">
           <Button asChild className="w-full">
            <Link href="/get-started">Get Started</Link>
          </Button>
        </div>
      </aside>

      <header className="md:hidden sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="font-bold">CareerCompass AI</span>
          </Link>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs">
               <div className="p-4">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-8">
                    <Compass className="h-6 w-6 text-primary" />
                    <span>CareerCompass AI</span>
                  </Link>
                  <div className="flex flex-col gap-4">
                    <NavLinks isMobile />
                    <Button asChild className="w-full mt-4">
                      <Link href="/get-started">Get Started</Link>
                    </Button>
                  </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
