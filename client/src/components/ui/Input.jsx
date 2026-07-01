import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = React.forwardRef(({
  label,
  error,
  success,
  icon: Icon,
  className,
  type = 'text',
  id,
  ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left mb-4">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-slate-800">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-4 text-slate-400">
            <Icon size={20} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          id={id}
          className={twMerge(
            clsx(
              'w-full bg-white text-slate-900 border-2 rounded-xl py-3 px-4 transition-all duration-200 focus:outline-none text-base',
              Icon ? 'pl-11' : 'pl-4',
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                : success
                ? 'border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-100'
                : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-blue-100',
              className
            )
          )}
          {...props}
        />
        {success && !error && (
          <div className="absolute right-4 text-green-500">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      {error && (
        <span className="text-xs font-medium text-red-500 pl-1 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
