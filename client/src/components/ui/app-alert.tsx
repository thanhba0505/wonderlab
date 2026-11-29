'use client';

import * as React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppAlertProps {
  variant?: 'error' | 'success';
  message: string;
  onDismiss?: () => void;
  className?: string;
}

export function AppAlert({ variant = 'error', message, onDismiss, className }: AppAlertProps) {
  const isError = variant === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={cn(
        'flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-sans shadow-2xs',
        isError
          ? 'border-rose-300 bg-rose-50 text-rose-800'
          : 'border-emerald-300 bg-emerald-50 text-emerald-800',
        className,
      )}
    >
      <div className="flex items-center gap-2 min-w-0">
        {isError ? (
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
        )}
        <span className="leading-relaxed break-words">{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className={cn(
            'rounded-md p-1 transition-colors shrink-0 cursor-pointer',
            isError
              ? 'text-rose-600 hover:bg-rose-100 hover:text-rose-800'
              : 'text-emerald-600 hover:bg-emerald-100 hover:text-emerald-800',
          )}
          aria-label="Đóng thông báo"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
