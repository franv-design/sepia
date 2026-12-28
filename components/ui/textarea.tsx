import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-adaptive="textarea"
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full min-w-0 resize-none rounded-xl text-base md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
