import { useState, type ReactNode } from "react"
import { useLanguage } from "./language"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export const row = "flex min-w-0 flex-wrap items-center gap-4"
export const stack = "grid min-w-0 gap-4"
export const variants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const
export const sizes = ["default", "sm"] as const

export function Preview({
  intro,
  children,
}: {
  intro: string
  children: ReactNode
}) {
  return (
    <>
      <p className="lcl-reading max-w-[42rem]">{intro}</p>
      <Card
        size="sm"
        className="min-w-0 overflow-visible rounded-none border-y py-6 ring-0 sm:py-8"
      >
        <CardContent className="grid min-w-0 gap-6 sm:px-8">
          {children}
        </CardContent>
      </Card>
    </>
  )
}
export function Controls({ children }: { children: ReactNode }) {
  const { t } = useLanguage()
  return (
    <fieldset className="min-w-0 border-t">
      <legend className="pr-3 font-mono text-xs text-muted-foreground">
        {t("Configuración", "Configuration")}
      </legend>
      <div className={row + " pt-4"}>{children}</div>
    </fieldset>
  )
}
export function Note({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="mt-4 grid min-w-0 gap-3">
      <h4 className="text-xl font-semibold">{title}</h4>
      <div className="lcl-reading grid min-w-0 gap-4 text-sm [&>p]:max-w-[42rem]">
        {children}
      </div>
    </div>
  )
}
export function Toggle({
  id,
  label,
  value,
  set,
}: {
  id: string
  label: string
  value: boolean
  set: (v: boolean) => void
}) {
  return (
    <Field horizontal id={id} label={label}>
      {(p) => (
        <Checkbox
          {...p}
          checked={value}
          onCheckedChange={(v) => set(v === true)}
        />
      )}
    </Field>
  )
}
export function Pick<T extends string>({
  id,
  label,
  options,
  value,
  set,
  labels,
}: {
  id: string
  label: string
  options: readonly T[]
  value: T
  set: (v: T) => void
  labels?: string[]
}) {
  return (
    <Field id={id} label={label}>
      {(p) => (
        <Select value={value} onValueChange={(v) => set(v as T)}>
          <SelectTrigger {...p}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((v, i) => (
              <SelectItem key={v} value={v}>
                {labels?.[i] ?? v}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
export function Code({
  children,
  title,
}: {
  children: string
  title?: string
}) {
  const { t } = useLanguage()
  const [result, set] = useState<{ code: string; ok: boolean }>()
  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      set({ code: children, ok: true })
    } catch {
      set({ code: children, ok: false })
    }
  }
  return (
    <details className="min-w-0 border-t pt-3 text-sm">
      <summary className="cursor-pointer font-medium">
        {t("Implementación", "Implementation")}
        {title && " · " + title}
      </summary>
      <div className={row + " my-3"}>
        <Button size="sm" variant="outline" onClick={copy}>
          {t("Copiar código", "Copy code")}
        </Button>
        <span role="status">
          {result?.code === children &&
            (result.ok
              ? t("Copiado", "Copied")
              : t(
                  "Selecciona el código para copiarlo manualmente.",
                  "Select the code to copy it manually."
                ))}
        </span>
      </div>
      <pre className="border-l-2 border-primary bg-muted p-4 [overflow-wrap:anywhere] whitespace-pre-wrap">
        <code>{children}</code>
      </pre>
    </details>
  )
}
