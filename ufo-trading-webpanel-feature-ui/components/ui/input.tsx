import * as React from "react"

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

interface InputProps extends React.ComponentProps<"input"> {
  isValid?: boolean,
  innerLabel?: boolean
  hasWrapper?: boolean
}

function Input({ className, type, isValid, innerLabel, hasWrapper, ...props }: InputProps) {
  return (
    !hasWrapper ? (
      <div className="relative">
        <input
          type={type}
          data-slot="input"
          className={cn(
            "file:text-foreground placeholder:text-t-secondary selection:bg-primary selection:text-secondary-foreground border-shade-05 flex h-12 w-full min-w-0 rounded-full border bg-card px-4.5 py-1 text-secondary-foreground text-sm outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            "hover:border-shade-08",
            "focus-visible:border-shade-08",
            isValid && "pr-14",
            innerLabel && "pl-6.5",
            "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
            className
          )}
          {...props}
        />
        {isValid && (
          <CheckIcon
            className="absolute top-1/2 right-5 -translate-y-1/2 text-primary-02"
            size={20}
          />
        )}
      </div>
    ) : (

      <input
        type={type}
        data-slot="input"
        className={cn(
          "file:text-foreground placeholder:text-t-secondary selection:bg-primary selection:text-primary-foreground  border-s-stroke2 flex h-12 w-full min-w-0 rounded-full border bg-transparent px-4.5 py-1 text-t-primary text-sm outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "hover:border-s-highlight",
          "focus-visible:border-s-highlight",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className
        )}
        {...props}
      />

    )
  )
}

export { Input }