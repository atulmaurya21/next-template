import React, { useState } from 'react';

export default function Collapsible({
  children,
  defaultOpen = false,
  className = '',
}: {
  children: (props: {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  }) => React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return <div className={className}>{children({ open, setOpen })}</div>;
}

export function CollapsibleTrigger({
  children,
  open,
  setOpen,
  className = '',
}: {
  children: React.ReactNode;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
}) {
  return (
    <button
      className={className}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      type="button"
    >
      {children}
    </button>
  );
}

export function CollapsibleContent({
  children,
  open,
  className = '',
}: {
  children: React.ReactNode;
  open: boolean;
  className?: string;
}) {
  return open ? <div className={className}>{children}</div> : null;
}
