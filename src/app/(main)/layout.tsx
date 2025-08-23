
'use client';
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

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
      return <div>Loading...</div>
  }

  if (!isLoggedIn) {
      return null;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
        <Header />
        <div className="flex-1 flex flex-col">
            <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                {children}
            </main>
            <Footer />
        </div>
    </div>
  );
}
