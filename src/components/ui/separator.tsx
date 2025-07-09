import React from 'react';

// Simple utility for merging class names
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Separator({
  className = '',
  orientation = 'horizontal',
}: {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}) {
  return orientation === 'vertical' ? (
    <div className={cn('w-px h-full bg-gray-200', className)} aria-orientation="vertical" />
  ) : (
    <div className={cn('h-px w-full bg-gray-200', className)} aria-orientation="horizontal" />
  );
}
