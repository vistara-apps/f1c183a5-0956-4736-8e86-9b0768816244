'use client';

import { useState, useEffect } from 'react';

interface Device {
  deviceId: string;
  name: string;
  maxWattage: number;
  currentWatts: number;
}

interface Alert {
  id: string;
  type: 'warning' | 'danger';
  message: string;
  timestamp: Date;
}

interface HistoricalData {
  timestamp: Date;
  watts: number;
}

export function usePowerData() {
  const [currentLoad, setCurrentLoad] = useState(0);
  const [devices, setDevices] = useState<Device[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);

  // Mock data generation
  useEffect(() => {
    // Initialize with sample devices
    const sampleDevices: Device[] = [
      { deviceId: '1', name: 'Refrigerator', maxWattage: 150, currentWatts: 120 },
      { deviceId: '2', name: 'Air Conditioner', maxWattage: 2000, currentWatts: 1800 },
      { deviceId: '3', name: 'TV', maxWattage: 100, currentWatts: 85 },
      { deviceId: '4', name: 'Computer', maxWattage: 300, currentWatts: 250 },
    ];

    setDevices(sampleDevices);

    // Generate historical data
    const now = new Date();
    const historical: HistoricalData[] = [];
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      const watts = Math.floor(Math.random() * 2000) + 1500; // Random load between 1500-3500W
      historical.push({ timestamp, watts });
    }
    setHistoricalData(historical);

    // Update current load
    updateCurrentLoad(sampleDevices);
  }, []);

  const updateCurrentLoad = (deviceList: Device[]) => {
    const totalLoad = deviceList.reduce((sum, device) => sum + device.currentWatts, 0);
    setCurrentLoad(totalLoad);

    // Check for alerts
    const totalCapacity = deviceList.reduce((sum, device) => sum + device.maxWattage, 0);
    const loadPercentage = (totalLoad / totalCapacity) * 100;

    const newAlerts: Alert[] = [];
    if (loadPercentage > 90) {
      newAlerts.push({
        id: 'overload',
        type: 'danger',
        message: 'Critical overload risk! Reduce power consumption immediately.',
        timestamp: new Date(),
      });
    } else if (loadPercentage > 80) {
      newAlerts.push({
        id: 'warning',
        type: 'warning',
        message: 'High power consumption detected. Monitor usage closely.',
        timestamp: new Date(),
      });
    }
    setAlerts(newAlerts);
  };

  const refreshData = () => {
    // Simulate refreshing data by slightly changing device loads
    setDevices(prevDevices =>
      prevDevices.map(device => ({
        ...device,
        currentWatts: Math.max(0, device.currentWatts + (Math.random() - 0.5) * 50),
      }))
    );
  };

  // Update current load when devices change
  useEffect(() => {
    updateCurrentLoad(devices);
  }, [devices]);

  return {
    currentLoad,
    devices,
    alerts,
    historicalData,
    refreshData,
  };
}

