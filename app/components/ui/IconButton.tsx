import { ReactNode } from 'react';

interface IconButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function IconButton({ children, onClick, variant = 'secondary' }: IconButtonProps) {
  const baseClasses = 'p-2 rounded-lg transition-colors';
  const variantClasses = {
    primary: 'bg-primary text-surface hover:bg-primary/90',
    secondary: 'bg-surface text-primary hover:bg-surface/80',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {children}
    </button>
  );
}

