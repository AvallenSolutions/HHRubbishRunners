'use client';
import { AppProvider } from '@/contexts/AppContext';

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <AppProvider>{children}</AppProvider>;
}
