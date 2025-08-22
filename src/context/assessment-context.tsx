
'use client';

import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import type { GenerateCareerSuggestionsInput, GenerateCareerSuggestionsOutput } from '@/lib/types';

// We keep the old type for compatibility, but it's not used in the new UI.
// The main `GenerateCareerSuggestionsOutput` now contains all necessary fields.
import type { SuggestAlternativeCareersOutput } from '@/lib/types';


interface AssessmentContextType {
  formData: GenerateCareerSuggestionsInput | null;
  setFormData: Dispatch<SetStateAction<GenerateCareerSuggestionsInput | null>>;
  careerSuggestions: GenerateCareerSuggestionsOutput | null;
  setCareerSuggestions: Dispatch<SetStateAction<GenerateCareerSuggestionsOutput | null>>;
  // The 'alternativeCareers' is now part of the main `careerSuggestions` object.
  // This state is kept for now to avoid breaking other parts of the app if they rely on it,
  // but it is no longer being set separately.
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
