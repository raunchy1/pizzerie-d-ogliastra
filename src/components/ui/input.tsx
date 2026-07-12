import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full border-b border-charcoal/35 bg-transparent px-0 py-2 text-base text-charcoal transition-colors placeholder:text-muted-fg focus-visible:border-copper focus-visible:outline-none disabled:opacity-40 md:text-sm",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };