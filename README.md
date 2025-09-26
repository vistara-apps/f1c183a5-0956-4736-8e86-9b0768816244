# WattWise - Power Consumption Monitor

A Base Wallet MiniApp for engineers and households to monitor real-time power consumption, receive overload alerts, and understand historical usage patterns.

## Features

### Real-time Load Monitoring
- Display live power consumption data for individual devices or the entire system
- Visual format optimized for MiniApp frame
- Instant awareness of current power usage

### Predictive Overload Alerts
- Immediate notifications when approaching critical load threshold
- Prevents outages and system damage
- Proactive overload warnings

### Historical Usage Visualization
- Analyze past power consumption patterns
- Simple charts and graphs for trend identification
- Cost-saving opportunity identification

### Basic Capacity Check
- Input power draw of potential new devices
- See estimated impact on current load
- Confident decisions about adding new appliances

## Technical Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Blockchain**: Base Network
- **Wallet Integration**: Base Wallet SDK
- **Charts**: Custom Canvas-based charting

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Design System

The app follows a custom design system with:
- Primary color: Blue (hsl(210 80% 50%))
- Accent color: Green (hsl(160 70% 45%))
- Warning color: Orange (hsl(30 90% 50%))
- Danger color: Red (hsl(0 80% 50%))
- Surface: Light gray (hsl(210 25% 100%))
- Background: Very light blue-gray (hsl(210 25% 95%))

## Business Model

Micro-transactions for advanced features:
- Advanced analytics ($0.50)
- Capacity planning tools ($1.00)
- Historical data export ($2.00)

## API Integration

- Base Wallet API for authentication and payments
- Mock IoT API for power consumption data (production-ready for real API integration)

## Deployment

The app is designed to run as a Base MiniApp within the Base Wallet ecosystem.

