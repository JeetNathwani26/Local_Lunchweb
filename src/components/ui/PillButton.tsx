import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'whatsapp' | 'outline' | 'ghost';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-brand-gradient text-white shadow-sm hover:opacity-90',
  whatsapp:  'bg-whatsapp text-white hover:opacity-90',
  outline:   'border border-light-border dark:border-dark-border text-light-text dark:text-white hover:border-brand-blue',
  ghost:     'text-light-muted dark:text-dark-muted hover:text-brand-cyan',
};

const sizeClasses = { sm: 'px-4 py-1.5 text-sm', md: 'px-6 py-2.5 text-base', lg: 'px-8 py-3.5 text-lg' };

export default function PillButton({ variant = 'primary', size = 'md', className, children, ...props }: PillButtonProps) {
  return (
    <button
      className={twMerge(clsx('rounded-full font-semibold transition-all duration-200 inline-flex items-center gap-2', variantClasses[variant], sizeClasses[size], className))}
      {...props}
    >
      {children}
    </button>
  );
}
