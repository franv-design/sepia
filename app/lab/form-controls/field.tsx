import { CircleAlert } from "lucide-react"
import type { ReactNode } from "react"
import { Label } from "@/components/ui/label"
import styles from "./form-controls.module.css"

// Local subset of the shadcn Field composition, using the installed Label.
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
  label: string
  description?: string
  required?: boolean
  error?: string
  horizontal?: boolean
  children: (props: {
    id: string
    "aria-describedby"?: string
    "aria-invalid"?: true
  }) => ReactNode
}) {
  const control = children({
    id,
    "aria-describedby":
      [description && id + "-description", error && id + "-error"]
        .filter(Boolean)
        .join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
  })
  return (
    <div
      data-slot="field"
      data-orientation={horizontal ? "horizontal" : "vertical"}
      data-invalid={error ? "" : undefined}
      className={styles.field}
    >
      {horizontal && control}
      <Label data-slot="field-label" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true">(obligatorio)</span>}
      </Label>
      {!horizontal && control}
      {description && (
        <p id={id + "-description"} data-slot="field-description">
          {description}
        </p>
      )}
      {error && (
        <p id={id + "-error"} data-slot="field-error" className={styles.error}>
          <CircleAlert aria-hidden="true" size={16} /> <span>{error}</span>
        </p>
      )}
    </div>
  )
}
