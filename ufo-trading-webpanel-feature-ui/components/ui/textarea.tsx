import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

interface TextareaProps extends React.ComponentProps<"textarea"> {
  isValid?: boolean
  innerLabel?: boolean
  hasWrapper?: boolean
}

function Textarea({
  className,
  isValid,
  innerLabel,
  hasWrapper,
  ...props
}: TextareaProps) {
  return !hasWrapper ? (
    <div className="relative">
      <textarea
        data-slot="textarea"
        className={cn(
          "file:text-foreground placeholder:text-t-secondary selection:bg-primary selection:text-secondary-foreground",
          "border-s-stroke2 flex w-full min-w-0 resize-none rounded-3xl border bg-transparent px-4.5 py-3 text-secondary-foreground text-sm outline-none",
          "hover:border-s-highlight focus-visible:border-s-highlight",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          "min-h-[96px]",
          isValid && "pr-14",
          innerLabel && "pl-6.5",
          className
        )}
        {...props}
      />

      {isValid && (
        <CheckIcon
          className="absolute top-4 right-5 text-primary-02"
          size={20}
        />
      )}
    </div>
  ) : (
    <textarea
      data-slot="textarea"
      className={cn(
        "file:text-foreground placeholder:text-t-secondary selection:bg-primary selection:text-primary-foreground",
        "border-shade-05 flex w-full min-w-0 resize-none rounded-3xl border bg-card px-4.5 py-3 text-t-primary text-sm outline-none",
        "hover:border-shade-08 focus-visible:border-shade-08",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        "min-h-[96px]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
