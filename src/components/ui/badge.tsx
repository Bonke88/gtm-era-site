import { h } from 'preact';
import { cn } from '@/lib/utils';

interface BadgeProps {
  className?: string;
  variant?: 'default' | 'secondary' | 'outline' | 'destructive';
  children?: preact.ComponentChildren;
}

const badgeVariants = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border border-border bg-background text-foreground hover:bg-muted",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
};

export const Badge = ({ className, variant = 'default', children }: BadgeProps) => (
  <div
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      badgeVariants[variant],
      className
    )}
  >
    {children}
  </div>
);
