'use client';

import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Dashboard } from '@/components/Dashboard';
import { AppShell } from '@/components/AppShell';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/onboarding');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-body">Loading WattWise...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to onboarding
  }

  return (
    <AppShell>
      <Dashboard />
    </AppShell>
  );
}</content>
</xai:function_call">The
<xai:function_call name="file_write">
<parameter name="filepath">components/Dashboard.tsx

