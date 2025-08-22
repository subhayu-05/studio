
'use client';

import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ResultsDisplay } from "@/components/careers/results-display";

function CareersContent() {
  return <ResultsDisplay />;
}

export default function CareersPage() {
  return (
    <div className="flex min-h-screen">
        <Header />
        <div className="flex flex-col flex-grow">
            <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                <CareersContent />
            </main>
            <Footer />
        </div>
    </div>
  )
}
