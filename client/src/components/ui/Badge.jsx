import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Badge = ({
  children,
  className,
  variant = 'info',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full text-xs px-2.5 py-1 transition-colors';

  const variants = {
    success: 'bg-green-50 text-green-700 border border-green-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    danger: 'bg-red-50 text-red-700 border border-red-200',
    info: 'bg-blue-50 text-blue-700 border border-blue-200',
    slate: 'bg-slate-100 text-slate-600 border border-slate-200',
  };

  return (
    <span
      className={twMerge(clsx(baseStyles, variants[variant], className))}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
