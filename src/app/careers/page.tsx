
'use client';

import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ResultsDisplay } from "@/components/careers/results-display";

function CareersContent() {
  return <ResultsDisplay />;
}

export default function CareersPage({ params }: { params: {} }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow p-4 md:p-8">
            <CareersContent />
        </main>
        <Footer />
    </div>
  )
}
