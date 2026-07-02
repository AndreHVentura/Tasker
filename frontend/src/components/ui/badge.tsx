import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        // Status variants
        completed:
          "border-transparent bg-status-completed text-white",
        "in-progress":
          "border-transparent bg-status-in-progress text-white",
        pending:
          "border-transparent bg-status-pending text-white",
        interrupted:
          "border-transparent bg-status-interrupted text-white",
        // Priority variants
        "priority-low":
          "border-transparent bg-priority-low/20 text-priority-low",
        "priority-medium":
          "border-transparent bg-priority-medium/20 text-priority-medium",
        "priority-high":
          "border-transparent bg-priority-high/20 text-priority-high",
        "priority-critical":
          "border-transparent bg-priority-critical/20 text-priority-critical",
        // Company variants
        compbyte:
          "border-primary/30 bg-primary/10 text-primary",
        aussel:
          "border-success/30 bg-success/10 text-success",
        memorial:
          "border-warning/30 bg-warning/10 text-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
