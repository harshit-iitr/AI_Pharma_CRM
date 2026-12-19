/**
 * Unified non-blocking toast notification helper backed by ToastProvider (window.toast).
 */
export const notify = {
  success: (message, title) => {
    if (typeof window !== 'undefined' && window.toast?.success) {
      window.toast.success(message, title);
    }
  },
  error: (message, title) => {
    if (typeof window !== 'undefined' && window.toast?.error) {
      window.toast.error(message, title);
    }
  },
  warning: (message, title) => {
    if (typeof window !== 'undefined' && window.toast?.warning) {
      window.toast.warning(message, title);
    }
  },
  info: (message, title) => {
    if (typeof window !== 'undefined' && window.toast?.info) {
      window.toast.info(message, title);
    }
  },
};
