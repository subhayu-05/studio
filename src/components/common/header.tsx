
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, Menu, Sun, Moon, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '../ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { getAuth, signOut } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase-config';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assessments', label: 'My Assessments', icon: ClipboardList },
  { href: '/careers', label: 'Full Pathway', icon: GraduationCap },
  { href: '/scholarships', label: 'Scholarships', icon: School },
  { href: '/chatbot', label: 'Chat with Mentor', icon: MessageSquare },
];

function NavLinks({ isMobile = false, onLinkClick, isCollapsed }: { isMobile?: boolean, onLinkClick?: () => void, isCollapsed?: boolean }) {
  const pathname = usePathname();

  const renderLink = (item: typeof navItems[0]) => (
     <Button
      key={item.href}
      asChild
      variant={pathname === item.href ? "secondary" : "ghost"}
      className={cn("w-full justify-start text-base", isCollapsed && !isMobile && "px-2 justify-center")}
      onClick={onLinkClick}
    >
      <Link href={item.href} className="flex items-center gap-3">
        <item.icon className="h-5 w-5 flex-shrink-0" />
        <span className={cn("truncate transition-opacity", (isCollapsed && !isMobile) ? "w-0 opacity-0" : "w-auto opacity-100")}>{item.label}</span>
      </Link>
    </Button>
  );

  if (isCollapsed && !isMobile) {
    return (
      <TooltipProvider delayDuration={0}>
        <nav className="flex flex-col items-start gap-2 w-full">
          {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                {renderLink(item)}
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </TooltipProvider>
    );
  }

  return (
    <nav className="flex flex-col items-start gap-2 w-full">
      {navItems.map(renderLink)}
    </nav>
  );
}


function ThemeToggle() {
    const [theme, setTheme] = useState('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const storedTheme = localStorage.getItem('theme') || 'light';
        setTheme(storedTheme);
    }, []);

    useEffect(() => {
        if (mounted) {
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            localStorage.setItem('theme', theme);
        }
    }, [theme, mounted]);
    
    if (!mounted) {
        return <Button variant="ghost" size="icon" disabled={true} />;
    }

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
    const router = useRouter();
    const { user, profile } = useAuth();
    const auth = getAuth(firebaseApp);

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/');
    };
    
    const getInitials = (name: string) => {
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user?.photoURL || ''} alt={profile?.fullName || 'User'} />
                        <AvatarFallback>{profile?.fullName ? getInitials(profile.fullName) : 'U'}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{profile?.fullName || 'Guest User'}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email || ''}</p>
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

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden md:flex flex-col border-r bg-card/50 backdrop-blur-sm p-4 gap-6 h-screen sticky top-0 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-72"
      )}>
        <div className="relative flex items-center justify-between font-bold text-xl text-foreground">
            <Link href="/dashboard" className={cn("flex items-center gap-2.5 min-w-0", isCollapsed && "w-full justify-center")}>
                <Compass className="h-7 w-7 text-primary flex-shrink-0" />
                <span className={cn("transition-opacity whitespace-nowrap", isCollapsed ? "opacity-0 w-0" : "opacity-100")}>CareerCompass</span>
            </Link>
            <Button variant="ghost" size="icon" className={cn("absolute right-0 transition-opacity duration-300", isCollapsed ? "opacity-0" : "opacity-100")} onClick={() => setIsCollapsed(true)}>
                <ChevronLeft />
            </Button>
             <Button variant="ghost" size="icon" className={cn("absolute right-1/2 translate-x-1/2 transition-opacity duration-300", isCollapsed ? "opacity-100" : "opacity-0")} onClick={() => setIsCollapsed(false)}>
                <ChevronRight />
            </Button>
        </div>

        <NavLinks isCollapsed={isCollapsed} />
        
        <div className="mt-auto space-y-4">
             <div className={cn("flex items-center transition-all", isCollapsed ? "justify-center" : "justify-between")}>
                <ThemeToggle />
                <div className={cn("transition-opacity", isCollapsed ? "opacity-0 w-0" : "opacity-100")}>
                    <UserProfile />
                </div>
            </div>
             <Button asChild className={cn("w-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden")}>
              <Link href="/get-started" className="flex items-center justify-center">
                <span className={cn("truncate", isCollapsed && "hidden")}>Get Started</span>
                 <ChevronRight className={cn("h-5 w-5", !isCollapsed && "hidden")} />
              </Link>
            </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between px-4">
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
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm bg-background/95 backdrop-blur-xl p-0 flex flex-col">
                  <SheetHeader className="p-4 border-b text-left">
                    <SheetTitle>
                        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg" onClick={() => setIsMobileMenuOpen(false)}>
                            <Compass className="h-6 w-6 text-primary" />
                            <span>CareerCompass</span>
                        </Link>
                    </SheetTitle>
                    <SheetDescription>
                        Navigate your career path with ease. Access all your tools and resources from here.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex-grow p-4">
                    <NavLinks isMobile onLinkClick={() => setIsMobileMenuOpen(false)} />
                  </div>
                   <div className="p-4 border-t mt-auto">
                        <Button asChild className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
                            <Link href="/get-started" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
                        </Button>
                    </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
