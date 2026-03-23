import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function InputField({
  label,
  name,
  type = 'number',
  value,
  onChange,
  placeholder,
  helperText,
  error,
  icon: Icon,
  unit,
  ...props
}) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        {label}
        {unit && (
          <span className="text-xs font-normal text-slate-400 dark:text-slate-500 ml-auto">
            {unit}
          </span>
        )}
      </label>

      <div className="relative group">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
            <Icon className="w-5 h-5" />
          </div>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={type === 'number' ? '0' : undefined}
          className={`
            w-full h-12 rounded-xl border bg-white dark:bg-slate-900
            text-slate-900 dark:text-white placeholder:text-slate-400
            transition-all duration-200 ease-out
            focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
            hover:border-slate-300 dark:hover:border-slate-600
            ${Icon ? 'pl-11' : 'pl-4'}
            ${unit ? 'pr-12' : 'pr-4'}
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-700'}
          `}
          {...props}
        />

        {unit && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">{unit}</span>
          </div>
        )}
      </div>

      {helperText && !error && (
        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <span className="inline-block w-1 h-1 rounded-full bg-slate-400" />
          {helperText}
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500 dark:text-red-400 flex items-center gap-1.5 animate-in slide-up">
          <AlertCircle className="w-4 h-4" />
          {error}
        </p>
      )}
    </div>
  );
}
