'use client';

import { useState } from 'react';
import { useWallet } from '../hooks/useWallet';
import { PrimaryButton } from './ui/PrimaryButton';
import { AppShell } from './ui/AppShell';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const { connect, isConnected } = useWallet();
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to WattWise',
      description: 'Monitor your power consumption and prevent overloads with smart alerts.',
      action: null,
    },
    {
      title: 'Connect Your Wallet',
      description: 'Connect your Base wallet to access personalized power monitoring features.',
      action: (
        <PrimaryButton onClick={connect} disabled={isConnected}>
          {isConnected ? 'Wallet Connected' : 'Connect Wallet'}
        </PrimaryButton>
      ),
    },
    {
      title: 'Grant Permissions',
      description: 'Allow access to power data for real-time monitoring and alerts.',
      action: (
        <PrimaryButton onClick={() => setStep(3)}>
          Grant Permissions
        </PrimaryButton>
      ),
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem('wattwise_onboarded', 'true');
      onComplete();
    }
  };

  const currentStep = steps[step];

  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-6">
        <div className="max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">
            {currentStep.title}
          </h1>
          <p className="text-body text-surface mb-8">
            {currentStep.description}
          </p>
          {currentStep.action || (
            <PrimaryButton onClick={handleNext}>
              {step === steps.length - 1 ? 'Get Started' : 'Next'}
            </PrimaryButton>
          )}
        </div>
      </div>
    </AppShell>
  );
}

