import { CircleAlert } from "lucide-react"
import type { ReactNode } from "react"
import { Label } from "@/components/ui/label"

type FieldControlProps = {
  id: string
  "aria-describedby"?: string
  "aria-invalid"?: true
}

export function Field({
  id,
  label,
  description,
  required,
  error,
  horizontal,
  children,
}: {
  id: string
  label: ReactNode
  description?: ReactNode
  required?: boolean
  error?: ReactNode
  horizontal?: boolean
  children: ReactNode | ((props: FieldControlProps) => ReactNode)
}) {
  const control =
    typeof children === "function"
      ? children({
          id,
          "aria-describedby":
            [description && id + "-description", error && id + "-error"]
              .filter(Boolean)
              .join(" ") || undefined,
          "aria-invalid": error ? true : undefined,
        })
      : children

  return (
    <div
      data-slot="field"
      data-orientation={horizontal ? "horizontal" : "vertical"}
      data-invalid={error ? "" : undefined}
      className={
        horizontal
          ? "grid min-h-8 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 [&>p]:col-start-2"
          : "grid min-w-0 gap-1.5"
      }
    >
      {horizontal && control}
      <Label
        data-slot="field-label"
        htmlFor={id}
        className="block leading-snug [overflow-wrap:anywhere] peer-disabled:opacity-100"
      >
        {label}
        {required && <span aria-hidden="true"> (obligatorio)</span>}
      </Label>
      {!horizontal && control}
      {description && (
        <p
          id={id + "-description"}
          data-slot="field-description"
          className="text-sm text-muted-foreground"
        >
          {description}
        </p>
      )}
      {error && (
        <p
          id={id + "-error"}
          data-adaptive="field-error"
          data-slot="field-error"
          className="flex items-start gap-1.5 text-sm"
        >
          <CircleAlert
            aria-hidden="true"
            size={16}
            className="mt-0.5 shrink-0"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
