"use client"

import { SlidersHorizontalIcon } from "lucide-react"
import { usePreferenceSession } from "@/app/preference-session"
import { useLanguage } from "./language"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

function PreferenceGroup({
  id,
  label,
  description,
  value,
  options,
  onChange,
}: {
  id: string
  label: string
  description?: string
  value: string
  options: string[][]
  onChange: (value: string) => void
}) {
  return (
    <div className="min-w-0 border-t pt-4">
      <p id={id} className="mb-2 font-semibold">
        {label}
      </p>
      {description && (
        <p id={`${id}-description`} className="mb-2 text-muted-foreground">
          {description}
        </p>
      )}
      <RadioGroup
        className="grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-2"
        aria-labelledby={id}
        aria-describedby={description ? `${id}-description` : undefined}
        value={value}
        onValueChange={onChange}
      >
        {options.map(([key, text]) => (
          <Label
            key={key}
            className="min-h-9 w-fit min-w-0 px-[min(1.5vw,0.375rem)] py-1"
          >
            <RadioGroupItem value={key} />
            {text}
          </Label>
        ))}
      </RadioGroup>
    </div>
  )
}

export function PublicPreferences() {
  const {
    scheme,
    setScheme,
    requested,
    setRequested: onChange,
    preset,
    setPreset: onPresetChange,
    systemReduced,
  } = usePreferenceSession()
  const { t } = useLanguage()
  const contrastOptions = [
    ["standard", "Standard"],
    ["high", "High Contrast"],
  ]
  const cognitiveOptions = [
    ["standard", t("Estándar", "Default")],
    ["enhanced", t("Activada", "On")],
  ]
  const motionOptions = [
    ["standard", t("Estándar", "Default")],
    ["reduce", t("Reducido", "Reduced")],
  ]
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <SlidersHorizontalIcon /> {t("Preferencias", "Preferences")}
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[90dvh] max-w-[min(32rem,94vw)] gap-4 overflow-y-auto overscroll-contain rounded-2xl p-[min(4vw,1.5rem)] [overflow-wrap:anywhere] sm:max-w-[min(32rem,94vw)]"
        showCloseButton={false}
      >
        <div className="grid gap-2">
          <DialogTitle className="text-2xl font-semibold">
            {t("Preferencias globales", "Global Preferences")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Se aplican a todo el sitio durante esta visita. Los controles de Explorar solo afectan a esa página.",
              "These settings apply across the site during this visit. Local controls apply only within Explore."
            )}
          </DialogDescription>
        </div>
        <PreferenceGroup
          id="site-contrast"
          label={t("Contraste", "Contrast")}
          value={requested.contrast ?? "standard"}
          options={contrastOptions}
          onChange={(contrast) =>
            onChange({
              ...requested,
              contrast: contrast === "high" ? "high" : "standard",
            })
          }
        />
        <PreferenceGroup
          id="site-cognitive"
          label="Structured Clarity"
          description={t(
            "Aumenta el espaciado del texto, limita el ancho de lectura, separa los mensajes y muestra los nombres de las acciones.",
            "Increases text spacing, limits line length, separates messages and shows action labels."
          )}
          value={preset ? "enhanced" : "standard"}
          options={cognitiveOptions}
          onChange={(value) => onPresetChange(value === "enhanced")}
        />
        <PreferenceGroup
          id="site-motion"
          label={t("Movimiento", "Motion")}
          value={requested.motion ?? "standard"}
          options={motionOptions}
          onChange={(motion) =>
            onChange({
              ...requested,
              motion: motion === "reduce" ? "reduce" : "standard",
            })
          }
        />
        <PreferenceGroup
          id="site-scheme"
          label={t("Esquema", "Scheme")}
          value={scheme}
          options={[
            ["light", t("Claro", "Light")],
            ["dark", t("Oscuro", "Dark")],
          ]}
          onChange={(value) => setScheme(value === "dark" ? "dark" : "light")}
        />
        {systemReduced && (
          <p className="text-muted-foreground">
            {t(
              "El sistema aplica movimiento reducido.",
              "Your device enforces reduced motion."
            )}
          </p>
        )}
        <DialogClose asChild>
          <Button variant="outline">
            {t("Cerrar preferencias", "Close preferences")}
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
