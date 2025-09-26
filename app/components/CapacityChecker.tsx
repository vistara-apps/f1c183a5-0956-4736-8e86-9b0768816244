'use client';

import { useState } from 'react';
import { PrimaryButton } from './ui/PrimaryButton';
import { InputSlider } from './ui/InputSlider';
import { AlertBanner } from './ui/AlertBanner';

interface Device {
  deviceId: string;
  name: string;
  maxWattage: number;
  currentWatts: number;
}

interface CapacityCheckerProps {
  devices: Device[];
  currentLoad: number;
}

export function CapacityChecker({ devices, currentLoad }: CapacityCheckerProps) {
  const [newDeviceWatts, setNewDeviceWatts] = useState(500);
  const [result, setResult] = useState<{
    projectedLoad: number;
    percentage: number;
    status: 'safe' | 'warning' | 'danger';
  } | null>(null);

  const totalCapacity = devices.reduce((sum, device) => sum + device.maxWattage, 0);

  const checkCapacity = () => {
    const projectedLoad = currentLoad + newDeviceWatts;
    const percentage = (projectedLoad / totalCapacity) * 100;

    let status: 'safe' | 'warning' | 'danger' = 'safe';
    if (percentage > 90) status = 'danger';
    else if (percentage > 80) status = 'warning';

    setResult({ projectedLoad, percentage, status });
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h3 className="text-heading font-semibold mb-4">Capacity Checker</h3>
        <p className="text-body mb-4">
          Check if adding a new device would overload your system.
        </p>

        <div className="space-y-4">
          <InputSlider
            label="New Device Power Draw (Watts)"
            value={newDeviceWatts}
            onChange={setNewDeviceWatts}
            min={50}
            max={3000}
            step={50}
          />

          <PrimaryButton onClick={checkCapacity}>
            Check Compatibility
          </PrimaryButton>
        </div>
      </div>

      {result && (
        <div className="bg-surface rounded-lg p-4 shadow-card">
          <h4 className="text-heading font-semibold mb-4">Capacity Analysis</h4>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-muted">Current Load</p>
              <p className="text-lg font-medium">{currentLoad}W</p>
            </div>
            <div>
              <p className="text-sm text-muted">Projected Load</p>
              <p className="text-lg font-medium">{result.projectedLoad}W</p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-muted">Capacity Utilization</p>
            <p className="text-lg font-medium">{result.percentage.toFixed(1)}%</p>
          </div>

          {result.status === 'danger' && (
            <AlertBanner
              type="danger"
              message="Adding this device would cause a critical overload! Consider upgrading your electrical system."
            />
          )}

          {result.status === 'warning' && (
            <AlertBanner
              type="warning"
              message="Adding this device would put you close to capacity limits. Monitor usage carefully."
            />
          )}

          {result.status === 'safe' && (
            <div className="bg-accent rounded-lg p-3">
              <p className="text-sm font-medium text-primary">
                ✅ Safe to add! This device fits within your capacity.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

