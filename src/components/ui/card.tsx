'use client';

import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, selected = false, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border transition-all duration-200',
        hover && 'hover:shadow-md hover:border-gray-200 cursor-pointer',
        selected && 'border-2 border-primary-500 bg-primary-50 shadow-sm',
        !selected && !hover && 'border-gray-100 shadow-sm',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => onClick && (e.key === 'Enter' || e.key === ' ') && onClick()}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-6 py-4 border-b border-gray-100', className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-6 py-4', className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl', className)}>{children}</div>;
}