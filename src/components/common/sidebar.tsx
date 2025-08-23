
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, Menu, Sun, Moon, LayoutDashboard, ClipboardList, GraduationCap, School, MessageSquare, X, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useAuth } from '@/hooks/use-auth';
import { getAuth, signOut } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase-config';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/assessments', label: 'My Assessments', icon: ClipboardList },
  { href: '/careers', label: 'Full Pathway', icon: GraduationCap },
  { href: '/scholarships', label: 'Scholarships', icon: School },
  { href: '/chatbot', label: 'Chat with Mentor', icon: MessageSquare },
];

function NavContent() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-y-2">
            {navItems.map((item) => {
                const isActive = pathname === item.href;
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

function UserProfile() {
    const router = useRouter();
    const { user, profile } = useAuth();
    const auth = getAuth(firebaseApp);

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/');
    };
    
    const getInitials = (name: string) => {
      if(!name) return '';
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    if(!user || !profile) return null;

    return (
        <div className="flex items-center gap-x-4 px-2">
            <Avatar className="h-10 w-10">
                <AvatarImage src={user.photoURL || ''} alt={profile.fullName || 'User'} />
                <AvatarFallback>{getInitials(profile.fullName)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                 <p className="text-sm font-semibold leading-6 text-foreground">{profile.fullName}</p>
                 <p className="truncate text-xs leading-5 text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                <span className="sr-only">Log out</span>
            </Button>
        </div>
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
            <UserProfile />
        </div>
    );

    return (
        <>
            {/* Mobile Sidebar */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetContent side="left" className="p-0 w-64 md:hidden">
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
