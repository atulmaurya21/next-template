'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx'; // optional, helpful for cleaner classes
import Loader from '@qcVkyc/components/shared/Loader';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'round';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /**
   * If true, removes outline, border, and box-shadow on focus/active states.
   * Use for icon buttons where you do not want a visible focus ring/border.
   */
  noFocusOutline?: boolean;
}

const variants = {
  primary: 'bg-[#2F4CDD] text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-white text-[#2F4CDD] border border-[#2F4CDD] hover:bg-[#F3F5FF]',
  outline: 'border border-[#2F4CDD] text-[#2F4CDD] hover:bg-[#F3F5FF]',
  round: 'bg-[#2F4CDD] text-white hover:bg-blue-700 focus:ring-blue-500',
};

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-base',
};

const NewButton = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className = '',
      children,
      disabled,
      type = 'button',
      noFocusOutline = false,
      ...props
    },
    ref,
  ) => {
    const buttonClasses = clsx(
      variants[variant],
      sizes[size],
      variant === 'round' ? 'rounded-full' : 'rounded-lg',
      'font-medium transition-colors duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'flex items-center justify-center gap-2',
      noFocusOutline && 'no-focus-outline',
      className,
    );

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        data-variant={variant}
        type={type}
        {...props}
      >
        <style>{`
          .no-focus-outline:focus, .no-focus-outline:active {
            outline: none !important;
            border: none !important;
            box-shadow: none !important;
            background: transparent;
          }
        `}</style>
        {leftIcon && !isLoading && leftIcon}
        {isLoading ? (
          <Loader size="sm" color={variant === 'primary' ? 'white' : '#2F4CDD'} />
        ) : (
          children
        )}
        {rightIcon && !isLoading && rightIcon}
      </button>
    );
  },
);

NewButton.displayName = 'NewButton';

export default NewButton;
