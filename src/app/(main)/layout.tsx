
'use client';
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { NavMobile } from "@/components/common/nav-mobile";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, loading, router]);

  if (loading) {
      return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      )
  }

  if (!isLoggedIn) {
      return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-grow pb-24">
            {children}
        </main>
        <NavMobile />
    </div>
  );
}
