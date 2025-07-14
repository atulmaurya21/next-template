import * as React from 'react';
import { CheckIcon } from 'lucide-react';

import { cn } from '@qcVkyc/lib/utils';

function Checkbox({
  className,
  checked = false,
  onChange,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <span
      data-slot="checkbox"
      className={cn(
        'inline-flex items-center justify-center peer size-5 shrink-0 rounded border border-input bg-background shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-primary text-primary-foreground' : '',
        className,
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="absolute opacity-0 w-0 h-0"
        {...props}
      />
      {checked && (
        <span className="flex items-center justify-center text-current">
          <CheckIcon className="size-4" />
        </span>
      )}
    </span>
  );
}

export { Checkbox };
