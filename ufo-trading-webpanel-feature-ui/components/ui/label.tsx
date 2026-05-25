import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CircleQuestionMark } from "lucide-react"


interface LabelProps extends React.ComponentProps<typeof LabelPrimitive.Root> {
  innerLabel?: boolean
  tooltip?: string
}

function Label({
  className,
  innerLabel,
  tooltip,
  ...props
}: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 font-medium text-foreground select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        innerLabel ? "absolute -top-2 left-6 px-1 z-1 bg-card text-xs leading-one pointer-events-none" : "leading-none text-sm",
        className
      )}
      {...props}
    >
      {props.children}
      {tooltip && !innerLabel && <Tooltip>
        <TooltipTrigger asChild>
          {/* <i className="icon-circle-info text-t-secondary hover:text-primary-01 cursor-pointer"/> */}
          <CircleQuestionMark className="w-5" />
        </TooltipTrigger>
        <TooltipContent side="right">{tooltip}</TooltipContent>
      </Tooltip>}
    </LabelPrimitive.Root>
  )
}

export { Label }