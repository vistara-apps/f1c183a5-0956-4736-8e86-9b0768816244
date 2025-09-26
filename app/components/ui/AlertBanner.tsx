import { AlertTriangle, X } from 'lucide-react';

interface AlertBannerProps {
  type: 'warning' | 'danger';
  message: string;
  onDismiss?: () => void;
}

export function AlertBanner({ type, message, onDismiss }: AlertBannerProps) {
  const bgColor = type === 'danger' ? 'bg-danger/10 border-danger/20' : 'bg-warning/10 border-warning/20';
  const textColor = type === 'danger' ? 'text-danger' : 'text-warning';

  return (
    <div className={`rounded-lg border p-4 mb-4 ${bgColor}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <AlertTriangle className={`w-5 h-5 mt-0.5 ${textColor}`} />
          <p className={`text-sm font-medium ${textColor}`}>{message}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className={`p-1 rounded-full hover:bg-black/10 ${textColor}`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

