
'use client';

import { useAuth } from '@/hooks/use-auth';
import DashboardPage from './(main)/dashboard/page';
import { LandingPage } from '@/components/common/landing-page';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';


export default function Home() {
  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isLoggedIn) {
      router.push('/dashboard');
    }
  }, [isLoggedIn, loading, router]);


  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (isLoggedIn) {
      return <DashboardPage />
  }

  return <LandingPage />;
}
