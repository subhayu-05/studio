'use client';

import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import type { GenerateCareerSuggestionsInput, GenerateCareerSuggestionsOutput, SuggestAlternativeCareersOutput } from '@/lib/types';

interface AssessmentContextType {
  formData: GenerateCareerSuggestionsInput | null;
  setFormData: Dispatch<SetStateAction<GenerateCareerSuggestionsInput | null>>;
  careerSuggestions: GenerateCareerSuggestionsOutput | null;
  setCareerSuggestions: Dispatch<SetStateAction<GenerateCareerSuggestionsOutput | null>>;
  alternativeCareers: SuggestAlternativeCareersOutput | null;
  setAlternativeCareers: Dispatch<SetStateAction<SuggestAlternativeCareersOutput | null>>;
  isLoading: boolean;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<GenerateCareerSuggestionsInput | null>(null);
  const [careerSuggestions, setCareerSuggestions] = useState<GenerateCareerSuggestionsOutput | null>(null);
  const [alternativeCareers, setAlternativeCareers] = useState<SuggestAlternativeCareersOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <AssessmentContext.Provider value={{ formData, setFormData, careerSuggestions, setCareerSuggestions, alternativeCareers, setAlternativeCareers, isLoading, setIsLoading }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}
