
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Menu, X, Sun, Moon, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assessments', label: 'My Assessments', icon: ClipboardList },
  { href: '/careers', label: 'Full Pathway', icon: GraduationCap },
  { href: '/scholarships', label: 'Scholarships', icon: School },
  { href: '/chatbot', label: 'Chat with Mentor', icon: MessageSquare },
];

function NavLinks({ isMobile = false, onLinkClick, isCollapsed }: { isMobile?: boolean, onLinkClick?: () => void, isCollapsed?: boolean }) {
  const pathname = usePathname();

  const navContent = navItems.map((item) => (
    <Button
      key={item.href}
      asChild
      variant={pathname === item.href ? "secondary" : "ghost"}
      className={cn("justify-start text-base", isCollapsed && "px-2")}
      onClick={onLinkClick}
    >
      <Link
        href={item.href}
        className="flex items-center gap-3"
      >
        <item.icon className="w-5 h-5" />
        <span className={cn(isCollapsed && !isMobile && "hidden")}>{item.label}</span>
      </Link>
    </Button>
  ));

  if (isCollapsed && !isMobile) {
    return (
      <TooltipProvider>
        <nav className={cn("flex flex-col gap-2", isMobile ? "items-start" : "items-stretch")}>
        {navItems.map((item) => (
          <Tooltip key={item.href} delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                asChild
                variant={pathname === item.href ? "secondary" : "ghost"}
                className="justify-start text-base px-2"
                onClick={onLinkClick}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-3"
                >
                  <item.icon className="w-5 h-5" />
                   <span className="sr-only">{item.label}</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="flex items-center gap-4">
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}
        </nav>
      </TooltipProvider>
    )
  }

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
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn("hidden md:flex flex-col border-r bg-card/50 backdrop-blur-sm p-4 gap-6 h-screen sticky top-0 transition-all duration-300", isCollapsed ? "w-20" : "w-72")}>
        <div className="relative flex items-center gap-2.5 font-bold text-xl text-foreground">
            <Link href="/" className={cn("flex items-center gap-2.5", isCollapsed && "w-full justify-center")}>
                <Compass className="h-7 w-7 text-primary" />
                <span className={cn("transition-opacity", isCollapsed ? "opacity-0 w-0" : "opacity-100")}>CareerCompass</span>
            </Link>
            {!isCollapsed && (
                <Button variant="ghost" size="icon" className="absolute -right-12 top-1/2 -translate-y-1/2" onClick={() => setIsCollapsed(true)}>
                    <ChevronLeft />
                </Button>
            )}
            {isCollapsed && (
                 <Button variant="ghost" size="icon" className="absolute -right-12 top-1/2 -translate-y-1/2" onClick={() => setIsCollapsed(false)}>
                    <ChevronRight />
                </Button>
            )}
        </div>
        <NavLinks isCollapsed={isCollapsed} />
        <div className="mt-auto">
          <div className={cn("flex items-center", isCollapsed ? "justify-center flex-col gap-2" : "justify-between")}>
             <Button asChild className={cn("bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow duration-300", isCollapsed && "w-full")}>
              <Link href="/get-started">
                <span className={cn(isCollapsed && "hidden")}>Get Started</span>
                 <span className={cn(!isCollapsed && "hidden")}>
                    <ChevronRight className="h-5 w-5" />
                 </span>
              </Link>
            </Button>
            <ThemeToggle />
          </div>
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
