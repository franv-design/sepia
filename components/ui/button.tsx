import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { actionBase, actionVariants, defaultActionSize } from "./action-styles"

const buttonVariants = cva(
  [actionBase, "adaptive-button group/button select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"],
  {
    variants: {
      variant: actionVariants,
      size: {
        default: defaultActionSize,
        xs: "min-h-6 gap-1 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "min-h-8 gap-1",
        lg: "min-h-10 gap-1.5",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(
        buttonVariants({
          variant: variant ?? "default",
          size: size ?? "default",
          className,
        })
      )}
      {...props}
    />
  )
}

export { Button, buttonVariants }
