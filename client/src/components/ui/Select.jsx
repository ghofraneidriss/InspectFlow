import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Select = React.forwardRef(({
  label,
  options = [],
  placeholder,
  error,
  icon: Icon,
  className,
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
          <div className="absolute left-4 text-slate-400 pointer-events-none">
            <Icon size={20} />
          </div>
        )}
        <select
          ref={ref}
          id={id}
          className={twMerge(
            clsx(
              'w-full bg-white text-slate-900 border-2 rounded-xl py-3 px-4 transition-all duration-200 focus:outline-none appearance-none text-base cursor-pointer',
              Icon ? 'pl-11' : 'pl-4',
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-blue-100',
              className
            )
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 text-slate-400 pointer-events-none">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <span className="text-xs font-medium text-red-500 pl-1 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
