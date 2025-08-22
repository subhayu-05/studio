
'use client';

import { AuthLayout } from "@/components/common/auth-layout";
import { ResultsDisplay } from "@/components/careers/results-display";

function CareersContent() {
  return <ResultsDisplay />;
}

export default function CareersPage() {
  return (
    <AuthLayout>
      <CareersContent />
    </AuthLayout>
  )
}
