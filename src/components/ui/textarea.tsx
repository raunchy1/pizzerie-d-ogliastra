import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[80px] w-full resize-none border-b border-charcoal/35 bg-transparent px-0 py-2 text-base text-charcoal transition-colors placeholder:text-muted-fg focus-visible:border-copper focus-visible:outline-none md:min-h-[100px] md:text-sm",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export { Textarea };