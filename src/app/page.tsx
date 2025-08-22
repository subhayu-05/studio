
'use client';

import { useAuth } from '@/context/auth-context';
import DashboardPage from './dashboard/page';


export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    // This part will not be hit if we are reverting to a state without login.
    // However, to make this a runnable state, we should probably show the dashboard.
    // The previous state before login would have just shown the dashboard.
    return <DashboardPage />;
  }

  return <DashboardPage />;
}
