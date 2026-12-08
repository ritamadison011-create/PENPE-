import React from 'react';
import { usePenpe } from '../context/PenpeContext';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts } = usePenpe();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon = <Info className="w-4 h-4 text-sky-400" />;
        let borderColor = 'border-sky-500/40 bg-slate-900/95';

        if (toast.type === 'success') {
          icon = <CheckCircle className="w-4 h-4 text-emerald-400" />;
          borderColor = 'border-emerald-500/40 bg-slate-900/95';
        } else if (toast.type === 'warning') {
          icon = <AlertCircle className="w-4 h-4 text-amber-400" />;
          borderColor = 'border-amber-500/40 bg-slate-900/95';
        } else if (toast.type === 'error') {
          icon = <XCircle className="w-4 h-4 text-rose-400" />;
          borderColor = 'border-rose-500/40 bg-slate-900/95';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-3.5 rounded-xl border text-slate-100 text-xs shadow-2xl backdrop-blur-md animate-slide-up ${borderColor}`}
          >
            <div className="flex-shrink-0">{icon}</div>
            <p className="font-medium leading-relaxed">{toast.message}</p>
          </div>
        );
      })}
    </div>
  );
};
