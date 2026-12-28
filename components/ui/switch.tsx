"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-adaptive="switch"
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full px-px data-[size=default]:h-6 data-[size=default]:w-10 data-[size=sm]:h-5 data-[size=sm]:w-8",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-adaptive="switch-thumb"
        data-slot="switch-thumb"
        className="pointer-events-none block shrink-0 rounded-full group-data-[size=default]/switch:size-[18px] group-data-[size=sm]/switch:size-[14px]"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
