import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper/50 disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-charcoal text-cream hover:bg-copper active:scale-[0.98]",
        copper:
          "bg-copper text-cream hover:bg-terracotta active:scale-[0.98]",
        outline:
          "border border-charcoal/20 bg-transparent text-charcoal hover:border-copper hover:text-copper",
        ghost:
          "text-charcoal hover:text-copper",
        cream:
          "bg-cream text-charcoal border border-charcoal/10 hover:border-copper/40",
        glass:
          "glass-light text-charcoal hover:bg-white/80",
      },
      size: {
        default: "h-12 px-7 text-sm tracking-wide",
        sm: "h-10 px-5 text-xs tracking-wider",
        lg: "h-14 px-10 text-sm tracking-widest uppercase",
        icon: "h-11 w-11",
      },
      rounded: {
        default: "rounded-none",
        full: "rounded-full",
        soft: "rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, rounded, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };