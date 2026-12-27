import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import type { ToastState } from '../types/portfolio';

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const icon =
    toast.variant === 'error' ? (
      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
    ) : toast.variant === 'info' ? (
      <Info className="w-4 h-4 text-sky-blue shrink-0" aria-hidden="true" />
    ) : (
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
    );

  return (
    <div
      role={toast.variant === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className="no-print fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-ui-elevated text-ui-text px-4 py-2.5 rounded-full shadow-2xl border border-ui-border max-w-sm"
    >
      {icon}
      <span className="text-xs font-medium leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 text-white/60 hover:text-white transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
