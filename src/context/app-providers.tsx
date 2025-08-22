
'use client';

import type { FC, ReactNode } from 'react';
import { AssessmentProvider } from './assessment-context';

export const AppProviders: FC<{ children: ReactNode }> = ({ children }) => {
  return (
      <AssessmentProvider>{children}</AssessmentProvider>
  );
};
