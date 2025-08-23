
'use client';

import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ResultsDisplay } from "@/components/careers/results-display";

function CareersContent() {
  return <ResultsDisplay />;
}

export default function CareersPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
        <Header />
        <div className="flex-1 flex flex-col">
            <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                <CareersContent />
            </main>
            <Footer />
        </div>
    </div>
  )
}
