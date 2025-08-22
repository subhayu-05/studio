'use client';

import { ResultsDisplay } from "@/components/careers/results-display";
import { ResultsSkeleton } from "@/components/careers/results-skeleton";
import { useAssessment } from "@/context/assessment-context";

export default function CareersPage() {
  const { isLoading, careerSuggestions } = useAssessment();
  
  // Show skeleton on initial load or if navigating directly while processing
  if (isLoading) {
    return <ResultsSkeleton />;
  }
  
  // After loading, if there are still no suggestions, it means user hasn't filled the form.
  // The ResultsDisplay component will handle this case.
  return <ResultsDisplay />;
}
