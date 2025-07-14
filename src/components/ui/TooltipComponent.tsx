import React, { useState, useRef } from 'react';

// Simple utility for merging class names
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

// Tailwind-only Tooltip implementation
export function Tooltip({
  children,
  content,
  className = '',
}: {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const show = () => {
    timeoutRef.current = setTimeout(() => setVisible(true), 100);
  };
  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  };

  return (
    <span className="relative inline-block" onMouseEnter={show} onMouseLeave={hide}>
      {children}
      {visible && (
        <span
          className={cn(
            'absolute z-50 left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-md shadow-lg whitespace-nowrap',
            className,
          )}
          role="tooltip"
        >
          {content}
        </span>
      )}
    </span>
  );
}
