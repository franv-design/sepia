import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { actionBase, actionVariants } from "./action-styles"

const badgeVariants = cva(
  [
    actionBase,
    "min-h-5 gap-1.5 leading-4",
    "adaptive-badge group/badge w-fit aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-4",
  ],
  {
    variants: { variant: actionVariants },
    defaultVariants: { variant: "default" },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant: variant ?? "default" }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
