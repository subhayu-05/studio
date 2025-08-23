
'use client';

import { useAuth } from '@/hooks/use-auth';
import { LandingPage } from '@/components/common/landing-page';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';


export default function Home() {
  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If not loading and the user is logged in, redirect to dashboard
    if (!loading && isLoggedIn) {
      router.replace('/dashboard');
    }
  }, [isLoggedIn, loading, router]);


  if (loading || isLoggedIn) {
    // Show a loading spinner while checking auth status or redirecting
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  // If not loading and not logged in, show the landing page
  return <LandingPage />;
}
