import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "relative px-7 bg-linear-to-b from-[#2C2C2C] to-[#282828] shadow-[inset_2px_0px_8px_2px_rgba(248,248,248,0.20)] border-0 text-t-light fill-t-light !transition-all after:absolute after:inset-0 after:border-[1.5px] after:border-white/20 after:rounded-3xl after:[mask-image:linear-gradient(to_top,transparent_0,black_100%)] hover:shadow-none dark:from-shade-10 dark:to-[#DEDEDE] dark:after:border-white/50 dark:after:shadow-[inset_2px_0px_8px_2px_rgba(24,24,24,0.25)] dark:after:transition-all dark:hover:text-shade-03 dark:hover:fill-shade-01 dark:hover:after:opacity-0",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border-s-stroke2 hover:border-s-highlight border bg-transparent hover:bg-transparent text-t-secondary hover:text-t-primary",
        secondary:
          "bg-secondary text-secondary-foreground hover:text-t-primary",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-t-primary",
        circle: "w-12 !p-0 gap-0 rounded-full rounded-full after:rounded-full hover:shadow-depth bg-b-surface2 text-t-secondary fill-t-secondary hover:text-t-primary hover:fill-t-primary dark:bg-b-surface2 dark:from-[#2A2A2A] dark:to-[#202020]",
        circleWhite: "w-12 !p-0 gap-0 rounded-full rounded-full after:rounded-full shadow-[inset_2px_0px_8px_2px_rgba(248,248,248,0.20)] hover:shadow-depth text-t-light fill-t-secondary  hover:fill-t-primary bg-linear-to-b from-[#2C2C2C] to-[#282828] hover:shadow-none dark:from-shade-10 dark:to-[#DEDEDE]",
        success: "relative px-7 rounded-full border-0 text-t-light fill-t-light \
          bg-linear-to-t to-[#01D5AD] from-[#01DF43] \
          after:absolute after:inset-0 after:rounded-full \
          hover:brightness-110 \
          transition-all",
      },
      size: {
        default: "h-12 px-7 py-2 has-[>svg]:px-3",
        xs: "h-8 gap-1.5 px-3 py-1 has-[>svg]:px-2.5",
        sm: "h-10 gap-1.5 px-4 py-2 has-[>svg]:px-2.5",
        lg: "h-13 px-7 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    compoundVariants: [
      {
        variant: "circle",
        size: "sm",
        className: "w-10 border border-s-stroke!",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }