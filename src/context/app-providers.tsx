'use client';

import type { FC, ReactNode } from 'react';
import { AssessmentProvider } from './assessment-context';
import { AuthProvider } from './auth-context';

export const AppProviders: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <AuthProvider>
      <AssessmentProvider>{children}</AssessmentProvider>
    </AuthProvider>
  );
};
