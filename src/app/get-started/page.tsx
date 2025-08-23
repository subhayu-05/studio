
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page is now an alias for /assessments for legacy URLs.
export default function GetStartedRedirectPage() {
    const router = useRouter();
    useEffect(() => {
        router.replace('/assessments');
    }, [router]);

    return (
       <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
}
