import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((type, message, title = '') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message, title }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4200);
  }, [removeToast]);

  const success = useCallback((msg, title) => addToast('success', msg, title), [addToast]);
  const error = useCallback((msg, title) => addToast('error', msg, title), [addToast]);
  const warning = useCallback((msg, title) => addToast('warning', msg, title), [addToast]);
  const info = useCallback((msg, title) => addToast('info', msg, title), [addToast]);

  const value = {
    addToast,
    removeToast,
    success,
    error,
    warning,
    info
  };

  // Expose global helper for convenient use anywhere in vanilla callbacks
  useEffect(() => {
    window.toast = {
      success,
      error,
      warning,
      info
    };
  }, [success, error, warning, info]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Floating Toast Notification Container */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[9999] flex flex-col space-y-2.5 max-w-sm w-full pointer-events-none px-3"
      >
        {toasts.map((t) => {
          const isSuccess = t.type === 'success';
          const isError = t.type === 'error';
          const isWarning = t.type === 'warning';

          const bgColor = isSuccess
            ? 'bg-slate-900 text-white border-emerald-500/40'
            : isError
            ? 'bg-slate-900 text-white border-rose-500/40'
            : isWarning
            ? 'bg-slate-900 text-white border-amber-500/40'
            : 'bg-slate-900 text-white border-sky-500/40';

          const iconColor = isSuccess
            ? 'text-emerald-400'
            : isError
            ? 'text-rose-400'
            : isWarning
            ? 'text-amber-400'
            : 'text-sky-400';

          return (
            <div
              key={t.id}
              className={`pointer-events-auto p-4 rounded-2xl border shadow-2xl backdrop-blur-md flex items-start space-x-3 transition-all animate-in slide-in-from-bottom-5 duration-300 ${bgColor}`}
            >
              <div className={`mt-0.5 shrink-0 ${iconColor}`}>
                {isSuccess ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isError ? (
                  <AlertCircle className="w-5 h-5" />
                ) : isWarning ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <Info className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1 pr-2">
                {t.title && (
                  <h5 className="text-xs font-black tracking-tight text-white mb-0.5">
                    {t.title}
                  </h5>
                )}
                <p className="text-xs text-slate-200 font-medium leading-relaxed">
                  {t.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer p-0.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    // Return graceful fallback if invoked outside ToastProvider
    return {
      success: (msg) => console.log('Toast success:', msg),
      error: (msg) => console.error('Toast error:', msg),
      warning: (msg) => console.warn('Toast warning:', msg),
      info: (msg) => console.info('Toast info:', msg),
    };
  }
  return context;
}
export default ToastContext;
