import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-adaptive="input"
      data-slot="input"
      className={cn(
        "min-h-9 w-full min-w-0 rounded-4xl text-base file:inline-flex file:min-h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
