"use client"

import { useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
import {
  PreferenceContext, lowCognitiveLoadPreset, resolvePreferences,
  standardPreset, useSystemReducedMotion,
} from "@/components/adaptive/preferences"
import "./dark.css"

const variants = [
  ["default", "Primary"], ["secondary", "Secondary"], ["destructive", "Destructive"],
  ["outline", "Outline"], ["ghost", "Ghost"], ["link", "Link"],
] as const

export default function DarkLab() {
  const [high, setHigh] = useState(false)
  const [reading, setReading] = useState(false)
  const [action, setAction] = useState("")
  const [draft, setDraft] = useState("")
  const [error, setError] = useState(false)
  const [model, setModel] = useState("Guía")
  const [result, setResult] = useState("")
  const prefs = resolvePreferences({ contrast: high ? "high" : "standard" }, reading ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion: useSystemReducedMotion() })
  const touch = useButtonTouchFeedback()

  return (
    <PreferenceContext.Provider value={prefs}>
      <main data-dark-d="" data-adaptive-scheme="dark" data-contrast={prefs.contrast}
        data-legibility={prefs.legibility} data-motion={prefs.motion}
        className="dark min-h-screen bg-background text-foreground" {...touch}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:px-10">
          <header className="grid gap-3">
            <p className="text-sm font-medium tracking-widest text-muted-foreground">{high ? "BR.3 / HIGH CONTRAST DARK" : "BR.2A / STANDARD DARK"}</p>
            <h1 className="text-4xl font-semibold">{high ? "High Contrast Dark" : "D \u00b7 Alternative"}</h1>
            <p className="max-w-prose text-muted-foreground">Prueba la primera columna con el puntero o el teclado. Las demás muestran referencias fijas. Ninguna acción elimina datos.</p>
            <label className="flex items-center gap-3">
              <Checkbox checked={reading} onCheckedChange={v => setReading(v === true)} />
              Low Cognitive Load
            </label>
            <label className="flex items-center gap-3">
              <Checkbox checked={high} onCheckedChange={v => setHigh(v === true)} />
              High Contrast
            </label>
          </header>
          <section aria-label="Estados de Button" className="min-w-0">
            <div className="hidden grid-cols-5 pb-3 text-sm text-muted-foreground lg:grid">
              {["Default · interactivo", "Hover", "Active", "Focus visible", "Disabled"].map(s => <span key={s}>{s}</span>)}
            </div>
            {variants.map(([variant, name]) => (
              <div key={variant} data-row={variant} className="grid grid-cols-1 items-center gap-y-5 border-t border-border py-5 sm:grid-cols-3 lg:grid-cols-5">
                <div><small className="mb-2 block lg:hidden">Default · interactivo</small>
                  <Button variant={variant} onClick={() => setAction(name)}>{name}</Button>
                </div>
                {(["hover", "active", "focus"] as const).map(state => (
                  <div key={state}>
                    <small className="mb-2 block lg:hidden">{state === "focus" ? "Focus visible" : state}</small>
                    <span data-preview={high && state === "active" ? "active" : undefined} data-sample={state} className={buttonVariants({ variant })}>{name}</span>
                  </div>
                ))}
                <div><small className="mb-2 block lg:hidden">Disabled</small>
                  <Button disabled variant={variant}>{name}</Button>
                </div>
              </div>
            ))}
            <p role="status" className="text-sm text-muted-foreground">{action ? "Última acción de prueba · " + action : "Activa un botón para comprobar su respuesta."}</p>
          </section>
          <section className="grid gap-4">
            <h2 className="text-xl font-semibold">Outline sobre Neutral/{high ? "900" : "800"}</h2>
            <div className="flex flex-wrap gap-6">
              <span data-original="" data-sample="border" className={buttonVariants({ variant: "outline" })}>Sand/500 · original</span>
              <span data-sample="border" className={buttonVariants({ variant: "outline" })}>Sand/{high ? "200" : "300"} · propuesta</span>
            </div>
          </section>
          <section className="grid min-w-0 gap-5 rounded-2xl bg-card p-5 text-card-foreground sm:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-2xl font-semibold">Taller en la biblioteca</h2>
              <Badge variant="secondary">Simulación local</Badge>
            </div>
            <div className="lcl-reading"><p>Empieza con una sesión piloto de una hora. Elige una actividad que pueda terminarse en la mesa y reserva unos minutos para recoger lo aprendido.</p></div>
            <form className="grid min-w-0 gap-3" onSubmit={event => {
              event.preventDefault()
              if (!draft.trim()) {
                setError(true)
                event.currentTarget.querySelector("textarea")?.focus()
                return
              }
              setResult(model + " · " + draft.trim())
              setDraft("")
            }}>
              <label htmlFor="draft">Mensaje</label>
              <Textarea id="draft" value={draft} aria-invalid={error} aria-describedby={error ? "error" : undefined}
                onChange={event => { setDraft(event.target.value); setError(false) }}
                placeholder="Escribe tu consulta…" />
              {error && <p id="error" role="alert" className="text-[color:var(--validation-message)]">Escribe un mensaje antes de enviar.</p>}
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor="model">Modelo</label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger id="model"><SelectValue /></SelectTrigger>
                  <SelectContent data-dark-d="" data-adaptive-scheme="dark" className="dark" position="popper">
                    <SelectItem value="Guía">Guía</SelectItem>
                    <SelectItem value="Guía detallada">Guía detallada</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="submit" className="ms-auto">{reading ? "Enviar mensaje" : "Enviar"}</Button>
              </div>
            </form>
            <p role="status" className="break-words text-muted-foreground">{result && "Envío simulado · " + result}</p>
          </section>
        </div>
      </main>
    </PreferenceContext.Provider>
  )
}
