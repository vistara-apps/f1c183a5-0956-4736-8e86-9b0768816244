# WattWise API Documentation

## Overview

WattWise is a Base MiniApp that provides power monitoring and management capabilities. This document outlines all APIs, components, and integration points.

## Architecture

### Core Components

#### AuthProvider (`components/AuthProvider.tsx`)
Manages Base Wallet authentication and user state.

**Props:**
- `children: ReactNode` - Child components to render

**Context Value:**
```typescript
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  isWalletConnected: boolean;
}
```

**Usage:**
```tsx
import { useAuth } from '@/components/AuthProvider';

function MyComponent() {
  const { user, connectWallet, isWalletConnected } = useAuth();

  if (!isWalletConnected) {
    return <button onClick={connectWallet}>Connect Wallet</button>;
  }

  return <div>Welcome, {user?.walletAddress}</div>;
}
```

#### Dashboard (`components/Dashboard.tsx`)
Main dashboard component displaying real-time power monitoring.

**Features:**
- Real-time load monitoring
- System status indicators
- Device status overview
- Alert notifications

**Data Sources:**
- `getCurrentSystemStatus()` from `lib/mock-data.ts`
- Updates every 30 seconds

#### AlertBanner (`components/AlertBanner.tsx`)
Displays system alerts and warnings.

**Props:**
```typescript
interface AlertBannerProps {
  type: 'warning' | 'danger';
  message: string;
  onDismiss?: () => void;
}
```

#### MetricCard (`components/MetricCard.tsx`)
Reusable card component for displaying metrics.

**Props:**
```typescript
interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  status?: 'optimal' | 'warning' | 'danger';
}
```

#### SimpleChart (`components/SimpleChart.tsx`)
Chart component using Recharts for data visualization.

**Props:**
```typescript
interface SimpleChartProps {
  data: any[];
  type: 'line' | 'bar';
  dataKey: string;
  xAxisKey: string;
  height?: number;
}
```

#### CapacityChecker (`components/CapacityChecker.tsx`)
Tool for checking device compatibility with current system capacity.

**Features:**
- Input slider for device wattage
- Real-time compatibility checking
- Warning messages for overload risks

#### PremiumGate (`components/PremiumGate.tsx`)
Component that gates premium features behind micro-transactions.

**Props:**
```typescript
interface PremiumGateProps {
  feature: PremiumFeature;
  children: ReactNode;
}
```

### Utility Libraries

#### Base Wallet Service (`lib/base-wallet.ts`)
Handles Base network wallet connections and transactions.

**Methods:**
```typescript
class BaseWalletService {
  connect(): Promise<{ address: string } | null>
  disconnect(): Promise<void>
  isWalletConnected(): boolean
  sendPayment(amount: string, to: string): Promise<string | null>
}
```

#### Mock Data (`lib/mock-data.ts`)
Provides simulated power consumption data.

**Key Functions:**
```typescript
generateMockReadings(hours: number): PowerReading[]
getCurrentSystemStatus(): SystemStatus
getHistoricalData(days: number): { timestamp: Date; totalWatts: number }[]
getRealtimeData(): number
```

#### Alerts (`lib/alerts.ts`)
Manages alert detection and notifications.

**Functions:**
```typescript
checkForAlerts(): Alert[]
getActiveAlerts(): Alert[]
```

#### Payments (`lib/payments.ts`)
Handles micro-transactions for premium features.

**Functions:**
```typescript
purchaseFeature(feature: PremiumFeature): Promise<boolean>
getFeaturePrice(feature: PremiumFeature): string
getAllFeaturePrices(): Record<PremiumFeature, string>
```

### Data Models

#### User
```typescript
interface User {
  userId: string;
  walletAddress: string;
  settings: UserSettings;
}

interface UserSettings {
  notificationsEnabled: boolean;
  maxCapacity: number; // watts
  alertThreshold: number; // percentage
  premiumFeatures: PremiumFeature[];
}
```

#### Device
```typescript
interface Device {
  deviceId: string;
  userId: string;
  name: string;
  maxWattage: number;
  category: DeviceCategory;
  isActive: boolean;
}

type DeviceCategory = 'lighting' | 'kitchen' | 'entertainment' | 'heating' | 'other';
```

#### Power Reading
```typescript
interface PowerReading {
  readingId: string;
  deviceId: string;
  timestamp: Date;
  watts: number;
}
```

#### System Status
```typescript
interface SystemStatus {
  totalLoad: number;
  maxCapacity: number;
  status: 'optimal' | 'warning' | 'danger';
  devices: Device[];
  recentReadings: PowerReading[];
}
```

#### Alert
```typescript
interface Alert {
  id: string;
  type: 'warning' | 'danger';
  message: string;
  timestamp: Date;
  deviceId?: string;
}
```

#### Capacity Check
```typescript
interface CapacityCheck {
  newDeviceWattage: number;
  projectedTotalLoad: number;
  isCompatible: boolean;
  warningMessage?: string;
}
```

### Premium Features
```typescript
type PremiumFeature =
  | 'advanced-analytics'
  | 'historical-trends'
  | 'capacity-planning'
  | 'custom-alerts';
```

## API Endpoints

### Base Wallet Integration
- **SDK**: `@coinbase/wallet-sdk`
- **Network**: Base mainnet
- **Purpose**: Authentication and payments

### Data APIs (Mocked for MVP)
- **Real-time Readings**: Simulated IoT data
- **Historical Data**: Generated based on patterns
- **Device Management**: Local state management

## Integration Guide

### Setting up Base Wallet

1. Install Coinbase Wallet SDK:
```bash
npm install @coinbase/wallet-sdk
```

2. Initialize wallet service:
```typescript
import { baseWalletService } from '@/lib/base-wallet';

// Connect wallet
const result = await baseWalletService.connect();
if (result) {
  console.log('Connected:', result.address);
}
```

### Adding New Premium Features

1. Add feature to `PremiumFeature` type
2. Update pricing in `lib/payments.ts`
3. Create feature component with `PremiumGate`
4. Update user settings to track feature access

### Customizing Alerts

1. Modify alert thresholds in `UserSettings`
2. Update `checkForAlerts()` logic in `lib/alerts.ts`
3. Customize alert messages and types

### Extending Charts

1. Add new chart types to `SimpleChart` component
2. Update data formatting in page components
3. Customize colors and styling via design tokens

## Error Handling

### Wallet Connection Errors
- Network connectivity issues
- User rejection of connection
- Unsupported wallet types

### Payment Errors
- Insufficient funds
- Network congestion
- Transaction failures

### Data Loading Errors
- Network timeouts
- Invalid data formats
- Missing permissions

## Performance Considerations

### Real-time Updates
- Dashboard updates every 30 seconds
- Debounced API calls to prevent spam
- Optimistic UI updates for better UX

### Chart Rendering
- Data aggregation for large datasets
- Lazy loading for historical data
- Responsive design for mobile devices

### Memory Management
- Cleanup of intervals and subscriptions
- Efficient data structures for readings
- Garbage collection of old data

## Security

### Wallet Security
- Secure key management via Coinbase Wallet
- No private keys stored in application
- Secure transaction signing

### Data Privacy
- Local data storage for user preferences
- No sensitive data transmitted
- User-controlled data sharing

### Payment Security
- On-chain transactions only
- No payment processing on application side
- Transparent fee structure

## Testing

### Unit Tests
- Component rendering tests
- Utility function tests
- Mock data validation

### Integration Tests
- Wallet connection flows
- Payment processing
- Data synchronization

### E2E Tests
- Complete user journeys
- Cross-device compatibility
- Performance testing

## Deployment

### Environment Variables
```env
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_COINBASE_APP_ID=your-app-id
NODE_ENV=production
```

### Build Process
```bash
npm run build
npm run start
```

### MiniApp Configuration
- Frame dimensions: Responsive
- Permissions: Wallet access, notifications
- Supported platforms: Base Wallet, Farcaster

## Support

For API questions or integration help:
- Check the Base documentation: https://docs.base.org
- Review Coinbase Wallet SDK docs
- Open issues on the project repository</content>
</xai:function_call">The
<xai:function_call name="run_command">
<parameter name="command">npm install

