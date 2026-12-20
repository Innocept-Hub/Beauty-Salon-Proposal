import React from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
}

export const Toast: React.FC<ToastProps> = ({ message, visible }) => {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed left-1/2 top-5 z-50 -translate-x-1/2 rounded-2xl surface-dark border border-sand/25 px-4 py-3 text-xs font-semibold text-sand shadow-lifted transition-all duration-300 max-w-[90vw] text-center ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4'
      }`}
    >
      {message}
    </div>
  );
};
