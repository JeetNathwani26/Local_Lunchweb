import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { HTMLAttributes } from 'react';

interface BentoCardProps extends HTMLAttributes<HTMLDivElement> {
  statusBadge?: string;
}

export default function BentoCard({ statusBadge, className, children, ...props }: BentoCardProps) {
  return (
    <div
      className={twMerge(clsx(
        'relative rounded-card border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-navy p-6 transition-colors duration-200 hover:border-brand-blue',
        className
      ))}
      {...props}
    >
      {statusBadge && (
        <span className="absolute top-4 right-4 text-micro text-status-live font-mono uppercase tracking-wider">
          {statusBadge}
        </span>
      )}
      {children}
    </div>
  );
}
