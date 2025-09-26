'use client';

import { useState } from 'react';
import { AppShell } from './ui/AppShell';
import { MetricCard } from './ui/MetricCard';
import { AlertBanner } from './ui/AlertBanner';
import { SimpleChart } from './ui/SimpleChart';
import { PrimaryButton } from './ui/PrimaryButton';
import { IconButton } from './ui/IconButton';
import { Tabs } from './ui/Tabs';
import { usePowerData } from '../hooks/usePowerData';

export function Dashboard() {
  const { currentLoad, devices, alerts, historicalData, refreshData } = usePowerData();
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'tools', label: 'Tools' },
  ];

  const totalCapacity = devices.reduce((sum, device) => sum + device.maxWattage, 0);
  const loadPercentage = (currentLoad / totalCapacity) * 100;
  const status = loadPercentage > 80 ? 'danger' : loadPercentage > 60 ? 'warning' : 'optimal';

  return (
    <AppShell>
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-display font-bold">WattWise</h1>
          <IconButton onClick={refreshData}>
            <RefreshCw className="w-5 h-5" />
          </IconButton>
        </div>

        {alerts.length > 0 && (
          <AlertBanner
            type={status === 'danger' ? 'danger' : 'warning'}
            message={`System load at ${loadPercentage.toFixed(1)}% - ${status === 'danger' ? 'Overload risk!' : 'Approaching limit'}`}
          />
        )}

        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MetricCard
                title="Current Load"
                value={`${currentLoad}W`}
                subtitle={`${loadPercentage.toFixed(1)}% of capacity`}
                trend={loadPercentage > 70 ? 'up' : 'stable'}
                icon="zap"
              />
              <MetricCard
                title="System Status"
                value={status === 'optimal' ? 'Optimal' : status === 'warning' ? 'Warning' : 'Critical'}
                subtitle={`${devices.length} devices connected`}
                trend={status === 'optimal' ? 'stable' : 'up'}
                icon="activity"
              />
            </div>

            <div className="bg-surface rounded-lg p-4 shadow-card">
              <h3 className="text-heading font-semibold mb-4">Power Consumption</h3>
              <SimpleChart data={historicalData} />
            </div>

            <div className="space-y-4">
              <h3 className="text-heading font-semibold">Devices</h3>
              {devices.map((device) => (
                <div key={device.deviceId} className="bg-surface rounded-lg p-4 shadow-card">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{device.name}</h4>
                      <p className="text-sm text-muted">Max: {device.maxWattage}W</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{device.currentWatts}W</p>
                      <p className="text-sm text-muted">
                        {((device.currentWatts / device.maxWattage) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tools' && (
          <CapacityChecker devices={devices} currentLoad={currentLoad} />
        )}
      </div>
    </AppShell>
  );
}

// Import missing icons
import { RefreshCw } from 'lucide-react';

