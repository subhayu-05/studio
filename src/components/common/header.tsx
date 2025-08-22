
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Menu, X, Sun, Moon, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assessments', label: 'My Assessments', icon: ClipboardList },
  { href: '/careers', label: 'Full Pathway', icon: GraduationCap },
  { href: '/scholarships', label: 'Scholarships', icon: School },
  { href: '/chatbot', label: 'Chat with Mentor', icon: MessageSquare },
];

function NavLinks({ isMobile = false, onLinkClick }: { isMobile?: boolean, onLinkClick?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex flex-col gap-2", isMobile ? "items-start" : "items-stretch")}>
      {navItems.map((item) => (
        <Button
          key={item.href}
          asChild
          variant={pathname === item.href ? "secondary" : "ghost"}
          className="justify-start text-base"
          onClick={onLinkClick}
        >
          <Link
            href={item.href}
            className="flex items-center gap-3"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        </Button>
      ))}
    </nav>
  );
}

function ThemeToggle() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        // Use effect to avoid hydration mismatch
        const storedTheme = localStorage.getItem('theme') || 'light';
        setTheme(storedTheme);
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    return (
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
    )
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 border-r bg-card/50 backdrop-blur-sm p-4 gap-6 h-screen sticky top-0">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-xl mb-4 text-foreground">
          <Compass className="h-7 w-7 text-primary" />
          <span>CareerCompass AI</span>
        </Link>
        <NavLinks />
        <div className="mt-auto flex items-center justify-between">
           <Button asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Link href="/get-started">Get Started</Link>
          </Button>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="font-bold">CareerCompass</span>
          </Link>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-background/90 backdrop-blur-xl">
               <div className="p-4 flex flex-col h-full">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-8">
                    <Compass className="h-6 w-6 text-primary" />
                    <span>CareerCompass</span>
                  </Link>
                  <div className="flex flex-col gap-4">
                    <NavLinks isMobile onLinkClick={() => setIsMobileMenuOpen(false)} />
                  </div>
                   <div className="mt-auto flex items-center justify-between">
                        <Button asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
                            <Link href="/get-started" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
