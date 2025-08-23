
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare, X, LogOut, User, Sparkles, Settings, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '../ui/sheet';
import { useAuth } from '@/hooks/use-auth';
import { getAuth, signOut } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase-config';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';


const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assessments', label: 'My Assessments', icon: ClipboardList },
  { href: '/careers', label: 'Full Pathway', icon: GraduationCap },
  { href: '/scholarships', label: 'Scholarships', icon: School },
  { href: '/opportunities', label: 'Opportunities', icon: Sparkles },
  { href: '/chatbot', label: 'Chat with Mentor', icon: MessageSquare },
  { href: '/profile', label: 'My Profile', icon: User },
];

function NavContent() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-y-2">
            {navItems.map((item) => {
                const isActive = pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard');
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'group flex items-center gap-x-3 rounded-md p-2 text-sm font-semibold leading-6',
                            isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )}
                    >
                        <item.icon className="h-5 w-5 shrink-0" />
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}

function UserProfileArea() {
    const router = useRouter();
    const { user, profile } = useAuth();
    const auth = getAuth(firebaseApp);

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };
    
    const getInitials = (name: string) => {
      if(!name) return 'U';
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    if(!user || !profile) return null;

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center gap-x-4 px-2 py-2 rounded-lg hover:bg-muted cursor-pointer transition-colors">
              <Avatar className="h-10 w-10">
                  <AvatarImage src={user.photoURL || ''} alt={profile.fullName || 'User'} />
                  <AvatarFallback>{getInitials(profile.fullName)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                   <p className="text-sm font-semibold leading-6 text-foreground">{profile.fullName}</p>
                   <p className="truncate text-xs leading-5 text-muted-foreground">{user.email}</p>
              </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
             <DropdownMenuItem onClick={() => router.push('/settings')}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
            </DropdownMenuItem>
             <DropdownMenuItem onClick={() => router.push('/help')}>
                <HelpCircle className="mr-2 h-4 w-4" />
                <span>Help</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
}

export function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (open: boolean) => void }) {
    const { user } = useAuth();

    if (!user) return null;

    const content = (
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-card px-6 pb-4">
            <Link href="/dashboard" className="flex h-16 shrink-0 items-center gap-2">
                <Compass className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl">CareerCompass</span>
            </Link>
            <div className="flex-1">
                 <NavContent />
            </div>
            <UserProfileArea />
        </div>
    );

    return (
        <>
            {/* Mobile Sidebar */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetContent side="left" className="p-0 w-64 md:hidden">
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    {content}
                </SheetContent>
            </Sheet>

            {/* Desktop Sidebar */}
            <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
                <div className="flex min-h-0 flex-1 flex-col border-r">
                    {content}
                </div>
            </div>
        </>
    );
}
