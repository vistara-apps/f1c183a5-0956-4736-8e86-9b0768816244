# WattWise - Smart Power Management

A Base Wallet MiniApp for engineers and households to monitor real-time power consumption, receive overload alerts, and understand historical usage patterns.

## Features

### Core Features
- **Real-time Load Monitoring**: Display live power consumption data for individual devices or the entire system
- **Predictive Overload Alerts**: Send immediate notifications when the system approaches a critical load threshold
- **Historical Usage Visualization**: View and analyze past power consumption patterns through simple charts and graphs
- **Basic Capacity Check**: Simplified tool allowing users to input the power draw of a potential new device

### Premium Features
- **Advanced Analytics**: Detailed usage patterns & predictions ($1.99)
- **Historical Trends**: Long-term usage analysis ($0.99)
- **Capacity Planning**: Plan for future power needs ($1.49)
- **Custom Alerts**: Personalized alert thresholds ($0.50)

## Technical Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for data visualization
- **Blockchain**: Base network integration
- **Wallet**: Coinbase Wallet SDK

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Coinbase Wallet

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd wattwise
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Environment Setup

Create a `.env.local` file with the following variables:

```env
# Base network configuration
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_COINBASE_APP_ID=your-coinbase-app-id
```

## Project Structure

```
wattwise/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main dashboard
│   ├── onboarding/        # Wallet connection flow
│   ├── history/           # Historical data page
│   └── tools/             # Tools and settings
├── components/            # Reusable UI components
│   ├── AuthProvider.tsx   # Wallet authentication
│   ├── Dashboard.tsx      # Main dashboard component
│   ├── MetricCard.tsx     # Data display cards
│   ├── AlertBanner.tsx    # Alert notifications
│   ├── SimpleChart.tsx    # Chart components
│   └── ...
├── lib/                   # Utility functions and types
│   ├── types.ts          # TypeScript interfaces
│   ├── mock-data.ts      # Mock data generators
│   ├── base-wallet.ts    # Base wallet integration
│   ├── alerts.ts         # Alert logic
│   └── payments.ts       # Micro-transaction handling
└── public/               # Static assets
```

## Design System

### Colors
- **Primary**: `hsl(210 80% 50%)` - Main brand color
- **Accent**: `hsl(160 70% 45%)` - Success and highlights
- **Warning**: `hsl(30 90% 50%)` - Warning states
- **Danger**: `hsl(0 80% 50%)` - Error states
- **Surface**: `hsl(210 25% 100%)` - Card backgrounds
- **Background**: `hsl(210 25% 95%)` - Page background

### Typography
- **Display**: `text-2xl font-bold` - Main headings
- **Heading**: `text-xl font-semibold` - Section headings
- **Body**: `text-base font-normal leading-7` - Body text
- **Caption**: `text-sm font-medium` - Captions and labels

### Spacing
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px

### Border Radius
- **sm**: 4px
- **md**: 8px
- **lg**: 12px
- **xl**: 16px

## API Integration

### Base Wallet API
- **Purpose**: User authentication and micro-transactions
- **SDK**: `@coinbase/wallet-sdk`
- **Documentation**: https://docs.base.org/base-app/build-with-minikit/quickstart

### Data Sources
- **Real-time Data**: Simulated IoT/smart home API
- **Historical Data**: Local storage with mock data generation
- **Alerts**: Client-side logic with configurable thresholds

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables for Production
```env
NODE_ENV=production
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_COINBASE_APP_ID=your-production-app-id
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Business Model

WattWise uses a micro-transaction model with tiered unlocks:
- **Free**: Basic monitoring and alerts
- **Premium**: Advanced analytics ($0.50-$2.00 per feature)
- **Subscription**: Full access for power users

All payments are processed via Base Wallet for seamless on-chain transactions.</content>
</xai:function_call">The
<xai:function_call name="file_write">
<parameter name="filepath">API_DOCUMENTATION.md

