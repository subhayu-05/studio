
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, Menu, X, Sun, Moon, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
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
        const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') || 'light' : 'light';
        setTheme(storedTheme);
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        if (typeof window !== 'undefined') {
            localStorage.setItem('theme', theme);
        }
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

function UserProfile() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    if (!user) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                        <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user } = useAuth();

  if (!user) return null;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn("hidden md:flex flex-col border-r bg-card/50 backdrop-blur-sm p-4 gap-6 h-screen sticky top-0 transition-all duration-300", isCollapsed ? "w-20" : "w-72")}>
        <div className="relative flex items-center justify-between font-bold text-xl text-foreground">
            <Link href="/dashboard" className={cn("flex items-center gap-2.5", isCollapsed && "w-full justify-center")}>
                <Compass className="h-7 w-7 text-primary" />
                <span className={cn("transition-opacity", isCollapsed ? "opacity-0 w-0" : "opacity-100")}>CareerCompass</span>
            </Link>
            <Button variant="ghost" size="icon" className={cn("transition-all", isCollapsed ? "opacity-0" : "opacity-100")} onClick={() => setIsCollapsed(true)}>
                <ChevronLeft />
            </Button>
             <Button variant="ghost" size="icon" className={cn("absolute right-1/2 translate-x-1/2 transition-all", isCollapsed ? "opacity-100" : "opacity-0")} onClick={() => setIsCollapsed(false)}>
                <ChevronRight />
            </Button>
        </div>
        <NavLinks isCollapsed={isCollapsed} />
        <div className="mt-auto space-y-4">
             <div className={cn("flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
                <ThemeToggle />
                {!isCollapsed && <UserProfile />}
            </div>
             <Button asChild className={cn("w-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow duration-300")}>
              <Link href="/get-started">
                <span className={cn(isCollapsed && "hidden")}>Get Started</span>
                 <span className={cn(!isCollapsed && "hidden")}>
                    <ChevronRight className="h-5 w-5" />
                 </span>
              </Link>
            </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="font-bold">CareerCompass</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <UserProfile />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs bg-background/90 backdrop-blur-xl">
                 <div className="p-4 flex flex-col h-full">
                    <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg mb-8">
                      <Compass className="h-6 w-6 text-primary" />
                      <span>CareerCompass</span>
                    </Link>
                    <div className="flex flex-col gap-4">
                      <NavLinks isMobile onLinkClick={() => setIsMobileMenuOpen(false)} />
                    </div>
                     <div className="mt-auto">
                          <Button asChild className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
                              <Link href="/get-started" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
                          </Button>
                      </div>
                  </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
