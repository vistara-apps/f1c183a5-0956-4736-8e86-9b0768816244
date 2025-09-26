import { TrendingUp, TrendingDown, Minus, Zap, Activity } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  icon?: 'zap' | 'activity';
}

export function MetricCard({ title, value, subtitle, trend, icon }: MetricCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-danger" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-accent" />;
      default:
        return <Minus className="w-4 h-4 text-muted" />;
    }
  };

  const getIcon = () => {
    switch (icon) {
      case 'zap':
        return <Zap className="w-5 h-5 text-warning" />;
      case 'activity':
        return <Activity className="w-5 h-5 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-muted">{title}</h3>
        {getIcon()}
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold text-primary">{value}</p>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </div>
        {trend && getTrendIcon()}
      </div>
    </div>
  );
}

