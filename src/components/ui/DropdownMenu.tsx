import React, { useState, useRef, useEffect } from 'react';
import { CheckIcon, CircleIcon } from 'lucide-react';

// Simple utility for merging class names
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

// DropdownMenu Context
const DropdownMenuContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
} | null>(null);

interface DropdownMenuProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenu({ children, open: openProp, onOpenChange }: DropdownMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = openProp !== undefined && onOpenChange !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const setOpen = isControlled ? onOpenChange! : setUncontrolledOpen;
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close menu on Escape or click outside
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement)?.closest('[data-dropdown-menu-content]')
      ) {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open, setOpen]);

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen, triggerRef }}>
      {children}
    </DropdownMenuContext.Provider>
  );
}

import { cloneElement, isValidElement } from 'react';

export function DropdownMenuTrigger({
  children,
  className,
  asChild = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(DropdownMenuContext);
  if (!ctx) throw new Error('DropdownMenuTrigger must be used within DropdownMenu');

  if (asChild && isValidElement(children)) {
    const child = children as React.ReactElement<
      unknown,
      string | React.JSXElementConstructor<unknown>
    >;
    const domProps = {
      className: cn(
        'outline-none',
        className ?? '',
        String((child.props as Record<string, unknown>).className ?? ''),
      ),
      'aria-haspopup': 'menu',
      'aria-expanded': ctx.open,
      'aria-controls': 'dropdown-menu',
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        console.log('Avatar button clicked!');
        const onClickProp = (child.props as Record<string, unknown>).onClick as
          | ((e: React.MouseEvent<HTMLButtonElement>) => void)
          | undefined;
        if (typeof onClickProp === 'function') onClickProp(e);
        ctx.setOpen(!ctx.open);
      },
      ref: ctx.triggerRef,
    };
    return cloneElement(child, {
      ...props,
      ...domProps,
    });
  }

  return (
    <button
      type="button"
      aria-haspopup="menu"
      aria-expanded={ctx.open}
      aria-controls="dropdown-menu"
      className={cn('outline-none', className ?? '')}
      onClick={() => {
        ctx.setOpen(!ctx.open);
      }}
      ref={ctx.triggerRef}
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuContent({
  children,
  className,
  align = 'start',
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  align?: 'start' | 'end' | 'center';
} & React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(DropdownMenuContext);
  const contentRef = useRef<HTMLDivElement>(null);
  // Focus first item on open
  useEffect(() => {
    if (ctx?.open && contentRef.current) {
      const first = contentRef.current.querySelector('[role="menuitem"]') as HTMLElement;
      first?.focus();
    }
  }, [ctx?.open]);

  if (!ctx?.open) return null;

  // Improved positioning: clamp to viewport, align right if needed
  const style: React.CSSProperties = {
    position: 'absolute',
    minWidth: 160,
    zIndex: 1000,
    transition:
      'opacity 0.18s cubic-bezier(0.4,0,0.2,1), transform 0.18s cubic-bezier(0.4,0,0.2,1)',
    opacity: ctx.open ? 1 : 0,
    transform: ctx.open ? 'translateY(0)' : 'translateY(-8px)',
  };
  if (ctx.triggerRef.current) {
    const rect = ctx.triggerRef.current.getBoundingClientRect();
    const menuWidth = 224; // w-56 = 224px
    const viewportWidth = window.innerWidth;
    let left = rect.left + window.scrollX;
    if (align === 'end') {
      left = rect.right - menuWidth + window.scrollX;
    }
    // Clamp to right edge
    if (left + menuWidth > viewportWidth - 8) {
      left = viewportWidth - menuWidth - 8;
    }
    style.left = Math.max(left, 8);
    // Clamp to bottom edge
    let top = rect.bottom + window.scrollY + 4;
    const menuHeight = 320; // max height for scroll
    const viewportHeight = window.innerHeight;
    if (top + menuHeight > viewportHeight - 8) {
      top = viewportHeight - menuHeight - 8;
    }
    style.top = Math.max(top, 8);
    style.maxHeight = menuHeight;
    style.overflowY = 'auto';
    style.width = menuWidth;
  }

  return (
    <div
      ref={contentRef}
      data-dropdown-menu-content
      id="dropdown-menu"
      role="menu"
      tabIndex={-1}
      className={cn(
        'bg-white border rounded-xl shadow-2xl p-2 outline-none focus:outline-none text-sm animate-dropdown-fade',
        className ?? '',
      )}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownMenuItem({
  children,
  className,
  onSelect,
  disabled,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  onSelect?: () => void;
  disabled?: boolean;
} & React.LiHTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      className={cn(
        'cursor-pointer px-2 py-1.5 rounded hover:bg-gray-100 focus:bg-gray-100 outline-none select-none',
        disabled ? 'opacity-50 pointer-events-none' : '',
        className ?? '',
      )}
      onClick={disabled ? undefined : onSelect}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) {
          onSelect?.();
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownMenuCheckboxItem({
  children,
  checked,
  onCheckedChange,
  className,
  ...props
}: {
  children: React.ReactNode;
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
} & React.LiHTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={0}
      className={cn(
        'flex items-center px-2 py-1.5 rounded hover:bg-gray-100 focus:bg-gray-100 outline-none select-none cursor-pointer',
        className ?? '',
      )}
      onClick={() => onCheckedChange?.(!checked)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          onCheckedChange?.(!checked);
        }
      }}
      {...props}
    >
      <span className="mr-2 flex items-center justify-center w-4 h-4">
        {checked ? <CheckIcon className="w-4 h-4 text-blue-600" /> : <span />}
      </span>
      {children}
    </div>
  );
}

// DropdownMenuLabel
export function DropdownMenuLabel({
  children,
  className,
  inset,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  inset?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="presentation"
      className={cn('px-2 py-1.5 text-sm font-medium', inset ? 'pl-8' : '', className ?? '')}
      {...props}
    >
      {children}
    </div>
  );
}

// DropdownMenuSeparator
export function DropdownMenuSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="separator" className={cn('my-1 h-px bg-gray-200', className ?? '')} {...props} />
  );
}

// DropdownMenuGroup
export function DropdownMenuGroup({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="group" className={cn(className ?? '')} {...props}>
      {children}
    </div>
  );
}

// DropdownMenuRadioGroup
export function DropdownMenuRadioGroup({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="radiogroup" className={cn(className ?? '')} {...props}>
      {children}
    </div>
  );
}

// DropdownMenuRadioItem
export function DropdownMenuRadioItem({
  children,
  checked,
  onSelect,
  className,
  ...props
}: {
  children: React.ReactNode;
  checked: boolean;
  onSelect?: () => void;
  className?: string;
} & React.LiHTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="menuitemradio"
      aria-checked={checked}
      tabIndex={0}
      className={cn(
        'flex items-center px-2 py-1.5 rounded hover:bg-gray-100 focus:bg-gray-100 outline-none select-none cursor-pointer',
        checked ? 'font-semibold text-blue-600' : '',
        className ?? '',
      )}
      onClick={() => onSelect?.()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          onSelect?.();
        }
      }}
      {...props}
    >
      <span className="mr-2 flex items-center justify-center w-4 h-4">
        {checked ? <CircleIcon className="w-3 h-3 fill-current text-blue-600" /> : <span />}
      </span>
      {children}
    </div>
  );
}
