import { h } from 'preact';
import { cn } from '@/lib/utils';

interface AvatarProps {
  className?: string;
  children?: preact.ComponentChildren;
}

export const Avatar = ({ className, children }: AvatarProps) => (
  <div
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
  >
    {children}
  </div>
);

interface AvatarImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const AvatarImage = ({ className, src, alt }: AvatarImageProps) => (
  <img
    src={src}
    alt={alt}
    className={cn("aspect-square h-full w-full object-cover", className)}
  />
);

interface AvatarFallbackProps {
  className?: string;
  children?: preact.ComponentChildren;
}

export const AvatarFallback = ({ className, children }: AvatarFallbackProps) => (
  <div
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-gray-200",
      className
    )}
  >
    {children}
  </div>
);
