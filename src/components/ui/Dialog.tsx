import React, { useEffect } from 'react';

interface DialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function Dialog({ open, onClose, children, className = '' }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 pointer-events-none"
    >
      <div
        role="button"
        aria-label="Close dialog"
        tabIndex={0}
        className={`bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-auto ${className} animate-dropdown-fade pointer-events-auto`}
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClose();
          }
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function DialogTitle({
  children,
  className = '',
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  return <h2 className={`text-lg font-semibold mb-4 ${className}`}>{children}</h2>;
}

export function DialogContent({
  children,
  className = '',
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  return <div className={`flex flex-col gap-4 ${className}`}>{children}</div>;
}

export function DialogActions({
  children,
  className = '',
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  return <div className={`flex flex-row gap-2 mt-6 justify-end ${className}`}>{children}</div>;
}
