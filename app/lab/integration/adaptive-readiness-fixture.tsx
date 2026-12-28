"use client"

import { useContext, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  diagnosticPreset,
  LocalCompositionContext,
  PreferenceContext,
  resolvePreferences,
  standardPreset,
  useAdaptiveBinding,
  useSystemReducedMotion,
  type CompositionContext,
  type EffectivePreferences,
  type RequestedPreferences,
} from "@/components/adaptive/preferences"
import styles from "./adaptive-readiness-fixture.module.css"

function Scope({ name, children }: { name: string; children: ReactNode }) {
  const binding = useAdaptiveBinding()
  return (
    <div {...binding} className={styles.scope} data-readiness-scope={name}>
      {children}
    </div>
  )
}

function LocalScope({
  name, context, children,
}: {
  name: string
  context: CompositionContext
  children: ReactNode
}) {
  const inherited = useContext(LocalCompositionContext)
  return (
    <LocalCompositionContext.Provider value={{ ...inherited, ...context }}>
      <Scope name={name}>{children}</Scope>
    </LocalCompositionContext.Provider>
  )
}

function Menu({ name }: { name: string }) {
  return (
    <div className={styles.scroll}>
      <Select defaultValue="alpha">
        <SelectTrigger aria-label={name}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className={styles.menu} position="popper" align="start">
          <SelectItem value="alpha">Alfa</SelectItem>
          <SelectItem value="beta" disabled>Beta (no disponible)</SelectItem>
          <SelectItem value="gamma">Gamma</SelectItem>
          <SelectItem value="delta">Delta</SelectItem>
          <SelectItem value="epsilon">Épsilon</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

function DiagnosticDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button data-readiness-action variant="outline">Abrir diálogo adaptativo</Button>
      </DialogTrigger>
      <DialogContent
        className={styles.dialog}
        overlayClassName={styles.scrim}
      >
        <DialogTitle>Diálogo adaptativo</DialogTitle>
        <DialogDescription>El menú conserva la configuración del ámbito de origen.</DialogDescription>
        <Menu name="Select adaptativo en diálogo" />
      </DialogContent>
    </Dialog>
  )
}

const controls = [
  { key: "contrast", label: "Contraste de diagnóstico", value: "diagnostic", option: "Paleta de prueba" },
  { key: "legibility", label: "Legibilidad de diagnóstico", value: "diagnostic", option: "Tipografía de prueba" },
  { key: "motion", label: "Movimiento de diagnóstico", value: "reduce", option: "Reducido" },
] as const

export function AdaptiveReadinessFixture() {
  const [diagnostic, setDiagnostic] = useState(false)
  const [requested, setRequested] = useState<RequestedPreferences>({})
  const [clipOwner, setClipOwner] = useState(false)
  const reducedMotion = useSystemReducedMotion()
  const preferences = resolvePreferences(
    requested,
    diagnostic ? diagnosticPreset : standardPreset,
    { reducedMotion },
  )

  function request<K extends keyof EffectivePreferences>(key: K, value: EffectivePreferences[K] | "") {
    setRequested((current) => {
      const next = { ...current }
      if (value) next[key] = value
      else delete next[key]
      return next
    })
  }

  return (
    <section
      className={styles.fixture}
      aria-labelledby="adaptive-readiness-title"
      onKeyDown={(event) => {
        if (event.key === "F8" && !event.repeat && event.target instanceof Element &&
          event.target.closest("[data-readiness-scope], [role=listbox], [role=dialog]")) {
          event.preventDefault()
          request("contrast", preferences.contrast === "standard" ? "diagnostic" : "standard")
        }
      }}
    >
      <h2 id="adaptive-readiness-title">006A.8 · Composición de preferencias</h2>
      <p>Valores experimentales. Pulsa F8 desde una muestra, el diálogo o su menú para cambiar el contraste con el portal abierto.</p>
      <div className={styles.controls}>
        <label>
          <input type="checkbox" checked={diagnostic} onChange={(event) => setDiagnostic(event.target.checked)} />
          {" "}Preset de diagnóstico
        </label>
        {controls.map(({ key, label, value, option }) => (
          <label key={key}>
            {label}{" "}
            <select value={requested[key] ?? ""} onChange={(event) => {
              const selected = event.target.value
              request(key, selected === value ? value : selected === "standard" ? "standard" : "")
            }}>
              <option value="">Seguir preset</option>
              <option value="standard">Standard</option>
              <option value={value}>{option}</option>
            </select>
          </label>
        ))}
        <label>
          <input type="checkbox" checked={clipOwner} onChange={(event) => setClipOwner(event.target.checked)} />
          {" "}Recortar propietario adaptativo
        </label>
        <Button variant="outline" onClick={() => {
          setRequested({})
          setDiagnostic(false)
          setClipOwner(false)
        }}>Restaurar Standard</Button>
      </div>
      <PreferenceContext.Provider value={preferences}>
        <div className={styles.samples} data-owner-clipped={clipOwner}>
          <Scope name="sibling">
            <Menu name="Select adaptativo hermano" />
          </Scope>
          <LocalScope name="owner" context={{ geometry: "expanded" }}>
            <Menu name="Select adaptativo propietario" />
            <LocalScope name="nested" context={{ direction: "rtl" }}>
              <DiagnosticDialog />
            </LocalScope>
          </LocalScope>
        </div>
      </PreferenceContext.Provider>
    </section>
  )
}
