"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // size & layout
        "size-5 shrink-0 rounded-sm",

        // base
        "bg-transparent border border-shade-05",

        // checked
        "data-[state=checked]:bg-green-01",
        "data-[state=checked]:border-transparent",

        // focus / hover
        "transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-green-01/40",
        "hover:border-green-01",

        // disabled
        "disabled:cursor-not-allowed disabled:opacity-50",

        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-shade-04"
      >
        <CheckIcon className="size-4 stroke-[3]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
