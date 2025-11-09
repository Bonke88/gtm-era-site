import { h } from 'preact';
import { cn } from '@/lib/utils';

interface CardProps {
  className?: string;
  children?: preact.ComponentChildren;
}

export const Card = ({ className, children }: CardProps) => (
  <div
    className={cn(
      "rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-shadow",
      className
    )}
  >
    {children}
  </div>
);

export const CardHeader = ({ className, children }: CardProps) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)}>
    {children}
  </div>
);

export const CardTitle = ({ className, children }: CardProps) => (
  <h3
    className={cn(
      "text-2xl font-semibold leading-tight tracking-tight",
      className
    )}
  >
    {children}
  </h3>
);

export const CardDescription = ({ className, children }: CardProps) => (
  <p className={cn("text-sm text-muted-foreground", className)}>
    {children}
  </p>
);

export const CardContent = ({ className, children }: CardProps) => (
  <div className={cn("p-6 pt-0", className)}>{children}</div>
);

export const CardFooter = ({ className, children }: CardProps) => (
  <div className={cn("flex items-center p-6 pt-0", className)}>
    {children}
  </div>
);
