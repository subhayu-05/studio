
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ClipboardList, MessageSquare, User, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/careers', label: 'Careers', icon: GraduationCap },
  { href: '/chatbot', label: 'Chatbot', icon: MessageSquare },
  { href: '/assessments', label: 'Profile', icon: User },
];

export function NavMobile() {
  const pathname = usePathname();
  const { isLoggedIn } = useAuth();
  
  if(!isLoggedIn) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t z-50 md:hidden">
      <nav className="flex justify-around items-center h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 text-muted-foreground w-full h-full"
            >
              <div
                className={cn(
                  'p-3 rounded-full transition-all duration-300',
                  isActive && 'bg-primary/10 -translate-y-2 shadow-lg'
                )}
              >
                <item.icon
                  className={cn(
                    'w-6 h-6 transition-colors duration-300',
                    isActive && 'text-primary'
                  )}
                />
              </div>
              <span
                className={cn(
                  'text-xs font-medium transition-opacity duration-300',
                  isActive ? 'opacity-100 text-primary' : 'opacity-100'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
