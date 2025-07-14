import * as React from 'react';
import { cn } from '@qcVkyc/lib/utils';

// Avatar container
export default function Avatar({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="avatar"
      className={cn('relative flex size-8 shrink-0 overflow-hidden rounded-full', className)}
      {...props}
    >
      {children}
    </div>
  );
}

// Avatar image
import Image from 'next/image';

type AvatarImageProps = Omit<React.ComponentProps<typeof Image>, 'ref'> & { alt?: string };

function AvatarImage({ className, alt = 'Avatar', src, ...props }: AvatarImageProps) {
  if (!src) return null;
  return (
    <Image
      data-slot="avatar-image"
      className={cn('aspect-square size-full object-cover', className)}
      alt={alt}
      src={src}
      {...props}
    />
  );
}

// Avatar fallback (shows initials or icon if image fails)
function AvatarFallback({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted flex size-full items-center justify-center rounded-full text-xs font-medium text-muted-foreground',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Avatar, AvatarImage, AvatarFallback };
