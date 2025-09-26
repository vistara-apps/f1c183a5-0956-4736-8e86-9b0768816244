'use client';

import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Onboarding } from './components/Onboarding';
import { useWallet } from './hooks/useWallet';

export default function Home() {
  const { isConnected, address } = useWallet();
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const onboarded = localStorage.getItem('wattwise_onboarded');
    setIsOnboarded(!!onboarded);
  }, []);

  if (!isConnected) {
    return <Onboarding onComplete={() => setIsOnboarded(true)} />;
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={() => setIsOnboarded(true)} />;
  }

  return <Dashboard />;
}

