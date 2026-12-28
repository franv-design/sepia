import { useState, type CSSProperties } from "react"
import Image from "next/image"
import { Copy, RotateCw, ThumbsUp, ThumbsDown, Check } from "lucide-react"
import journal from "./research/journal.module.css"
import chatStyles from "./demo/chat/chat.module.css"
import { initialConversations } from "./demo/chat/conversation-data"
import { useChatLanguage } from "./demo/chat/chat-language"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "./language"
import inventory from "./color-inventory.json"
import { HighContrastDirections } from "./high-contrast-directions"
import es from "./research-media/es1280.png"
import en from "./research-media/en1280.png"
import mobileEs from "./research-media/es390.png"
import mobileEn from "./research-media/en390.png"

const columns = "grid gap-5 @min-[36rem]/study:grid-cols-3"
const light =
  "bg-background text-foreground p-4 @max-[22rem]/study:p-1 grid grid-cols-1 gap-5"
export function Layers() {
  const { t } = useLanguage()
  return (
    <div data-standard-light="" data-contrast="standard" className={light}>
      <div className={columns}>
        {[
          t("Maia · referencia", "Maia · reference"),
          t("Sin capa", "No layer"),
          t("Capa exterior", "Outer layer"),
        ].map((name, i) => (
          <div key={i} className="grid justify-items-start gap-4">
            <span
              aria-hidden
              className="m-2 rounded-sm bg-primary text-primary-foreground"
              style={{
                boxShadow:
                  i === 2 ? "0 0 0 4px var(--primitive-sand-200)" : undefined,
                outline:
                  i === 2 ? "2px solid var(--primitive-sea-500)" : undefined,
                outlineOffset: 2,
              }}
            >
              <Check size={24} />
            </span>
            <b>{name}</b>
            <span>
              {
                [
                  t("Marca interior", "Inner mark"),
                  t("Sin respuesta exterior", "No outer feedback"),
                  t("Marca + presión + foco", "Mark + press + focus"),
                ][i]
              }
            </span>
          </div>
        ))}
      </div>
      <p>
        {t(
          "005A · El ensayo empezó con 8 px alrededor del control. En 005A.3 la capa seguía su forma a 4 px. Active sustituye a Hover porque ambos indican qué hace el puntero. La marca responde a otra pregunta. ¿Qué elegí?",
          "005A · The trial started with 8 px around the control. By 005A.3 the layer followed its shape at 4 px. Active replaces Hover because both describe pointer activity. The mark answers a different question. What did I choose?"
        )}
      </p>
    </div>
  )
}

export function DisabledComparison() {
  const { t } = useLanguage()
  return (
    <div data-standard-light="" data-contrast="standard" className={light}>
      <p>
        {t(
          "Aproximación a la atenuación de Maia frente a controles Sepia. Compara el texto, el check y la posición del interruptor.",
          "Approximation of Maia’s dimming alongside Sepia controls. Compare the text, check and switch position."
        )}
      </p>
      <div className={columns}>
        {["Maia · White", "Sepia · White", "Sepia · Sand/200"].map(
          (name, i) => (
            <div key={i} className="grid gap-4">
              <strong>{name}</strong>
              <div
                className="grid gap-5 p-3 @max-[22rem]/study:p-1"
                style={{
                  background: i === 2 ? "var(--primitive-sand-200)" : "white",
                }}
              >
                {i === 0 ? (
                  <div className="grid min-w-0 grid-cols-1 gap-5 opacity-50">
                    <button
                      disabled
                      className="rounded-md bg-primary p-2 text-center text-primary-foreground"
                    >
                      {t("Guardar", "Save")}
                    </button>
                    <Check
                      className="rounded bg-primary text-primary-foreground"
                      size={20}
                    />
                    <span className="flex h-6 w-10 justify-end rounded-full bg-primary p-1">
                      <span className="size-4 rounded-full bg-background" />
                    </span>
                    <input
                      disabled
                      aria-label={t("Título · Maia", "Title · Maia")}
                      className="min-w-0 rounded-md border border-input p-2"
                      value="Sepia"
                    />
                  </div>
                ) : (
                  <>
                    <Button disabled>{t("Guardar", "Save")}</Button>
                    <Checkbox
                      disabled
                      checked
                      aria-label={name + " · " + t("Incluir", "Include")}
                    />
                    <Switch
                      disabled
                      checked
                      aria-label={name + " · " + t("Avisos", "Alerts")}
                    />
                    <Input
                      disabled
                      value="Sepia"
                      aria-label={name + " · " + t("Título", "Title")}
                    />
                  </>
                )}
              </div>
            </div>
          )
        )}
      </div>
      <p>
        {t(
          "En Sepia el trazo discontinuo indica indisponibilidad donde hay perímetro. También se conserva el punto de Radio. El fondo Sand/200 pone a prueba la tinta sin aplicar la excepción local de BR.1.",
          "Sepia uses a dashed stroke where there is a perimeter. The radio dot also remains visible. Sand/200 stresses the ink without the local BR.1 adjustment."
        )}
      </p>
    </div>
  )
}

export function Adjacency() {
  const { t } = useLanguage()
  return (
    <div data-standard-light="" data-contrast="standard" className={light}>
      <div className={columns}>
        {["White", "Neutral/100", "Sand/200"].map((s, i) => (
          <div key={s} className="grid gap-2">
            <span
              className="p-5"
              aria-hidden
              style={{
                background: [
                  "white",
                  "var(--primitive-neutral-100)",
                  "var(--primitive-sand-200)",
                ][i],
              }}
            >
              <span className="block h-1 bg-input" />
            </span>
            {s} · {[6.72, 6.03, 3.83][i]}:1
          </div>
        ))}
      </div>
      <div
        className="p-5 text-center"
        style={{
          background: "var(--primitive-sand-200)",
          color: "var(--primitive-neutral-900)",
        }}
      >
        {t("Exterior · Sand/200 · 2,97:1", "Outside · Sand/200 · 2.97:1")}
        <div
          className="mt-3 border-4 bg-background p-3"
          style={{ borderColor: "var(--primitive-terracota-400)" }}
        >
          {t("Interior · Neutral/50 · 5,00:1", "Inside · Neutral/50 · 5.00:1")}
        </div>
      </div>
    </div>
  )
}

export function Roles() {
  const { t } = useLanguage()
  const [changed, set] = useState(false)
  return (
    <div data-standard-light="" data-contrast="standard" className={light}>
      <p>
        {t(
          "Standard Light · Cambia solo el límite del campo. El separador y el menú conservan su asignación.",
          "Standard Light · Change only the field boundary. The divider and menu keep their assignments."
        )}
      </p>
      <div
        className={columns}
        style={
          changed
            ? ({ "--input": "var(--primitive-sea-500)" } as CSSProperties)
            : undefined
        }
      >
        {["border", "input", "overlay-border"].map((name) => {
          const source =
            changed && name === "input"
              ? "primitive-sea-500"
              : inventory.roles
                  .flatMap((g) => g.items)
                  .find((r) => r.name === name)?.standard
          return (
            <div key={name} className="grid gap-2">
              <code>--{name}</code>
              <span
                className="h-2"
                style={{ background: "var(--" + name + ")" }}
              />
              {source
                ?.replace("primitive-", "")
                .replace("-", "/")
                .replace(/^./, (s) => s.toUpperCase())}
            </div>
          )
        })}
      </div>
      <Button
        variant="outline"
        aria-pressed={changed}
        onClick={() => set(!changed)}
      >
        {t("Probar Sea/500 en el campo", "Try Sea/500 on the field")}
      </Button>
    </div>
  )
}

export function Directions() {
  return <HighContrastDirections research />
}

export function Ratios() {
  const { t, language } = useLanguage()
  const format = new Intl.NumberFormat(language, { minimumFractionDigits: 2 })
  return (
    <div className="grid gap-4">
      <p>
        {t(
          "HC.2 · Ratios nominales sobre Neutral/50 en Light. Cada par empieza por Standard y termina en High Contrast. Escala de 0 a 13.",
          "HC.2 · Nominal ratios on Neutral/50 in Light. Each pair starts with Standard and ends with High Contrast. Scale from 0 to 13."
        )}
      </p>
      {[
        [6.45, 8.82],
        [5.74, 10.84],
        [5, 8.3],
        [7.19, 12.75],
      ].map((pair, i) => (
        <div key={i} className="grid gap-2 border-t pt-4">
          <b>
            {
              [
                t("Borde de campo", "Field edge"),
                t("Foco", "Focus ring"),
                t("Mensaje de validación", "Validation message"),
                t("Texto deshabilitado", "Disabled text"),
              ][i]
            }
          </b>
          {pair.map((v, j) => (
            <div
              key={v}
              className="grid grid-cols-1 items-center gap-2 @min-[32rem]/study:grid-cols-[13rem_1fr]"
            >
              <span className="flex flex-wrap justify-between gap-2 tabular-nums">
                {j ? "High Contrast" : "Standard"} <b>{format.format(v)}:1</b>
              </span>
              <span
                aria-hidden
                className="border-t-[6px] border-primary"
                style={{
                  width: (v / 13) * 100 + "%",
                  borderStyle: j ? "solid" : "dashed",
                }}
              />
            </div>
          ))}
        </div>
      ))}
      <p className="lcl-reading text-sm">
        {t(
          "Fuente · HIGH_CONTRAST_CONSOLIDATION_REPORT, adyacencias sRGB. Estos cálculos históricos no miden la versión actual ni indican si las personas distinguen los estados.",
          "Source · HIGH_CONTRAST_CONSOLIDATION_REPORT, sRGB adjacencies. These historical calculations do not measure the current build or show whether people can distinguish states."
        )}
      </p>
    </div>
  )
}

export function Reading() {
  const { t, translate } = useChatLanguage()
  const [read, setRead] = useState(true),
    [explicit, setExplicit] = useState(true)
  const reply = initialConversations[0].turns[0].blocks[0]
  const actions = [
    { icon: Copy, label: t("Copiar", "Copy") },
    { icon: RotateCw, label: t("Regenerar", "Regenerate") },
    { icon: ThumbsUp, label: t("Útil", "Helpful") },
    { icon: ThumbsDown, label: t("No útil", "Unhelpful") },
  ]
  return (
    <>
      <p>
        {t(
          "Compara la misma respuesta de Demo con Standard y las combinaciones de LCL.2. Las acciones ilustran su presentación, no son operables.",
          "Compare the same Demo response in Standard and the LCL.2 combinations. Actions illustrate their presentation and are not operable."
        )}
      </p>
      <div className="flex flex-wrap gap-5">
        {[
          t("Lectura mejorada", "Enhanced legibility"),
          t("Presentación explícita", "Explicit presentation"),
        ].map((label, i) => (
          <div key={i} className="flex items-center gap-3">
            <Checkbox
              id={"reading-" + i}
              checked={i ? explicit : read}
              onCheckedChange={(v) => (i ? setExplicit : setRead)(!!v)}
            />
            <Label htmlFor={"reading-" + i}>{label}</Label>
          </div>
        ))}
      </div>
      <div className={journal.clarityComparison}>
        {[
          { enhanced: false, labelled: false, name: "Standard", reference: true },
          {
            enhanced: read,
            labelled: explicit,
            name:
              read && explicit
                ? "Structured Clarity"
                : t("Exploración LCL.2", "LCL.2 exploration"),
            reference: false,
          },
        ].map(({ enhanced, labelled, name, reference }) => (
          <div className={journal.clarityView} key={String(reference)}>
            <strong>{name}</strong>
            <div
              data-research-clarity={reference ? "standard" : "comparison"}
              data-legibility={enhanced ? "enhanced" : "standard"}
              data-structured={String(labelled)}
              className={journal.claritySpecimen + " " + chatStyles.reply}
            >
              <p className={journal.clarityAssistant}>
                <strong>{t("Asistente", "Assistant")}</strong>{" "}
                · {translate("Guía")}
              </p>
              <div className={enhanced ? chatStyles.reading + " lcl-reading" : chatStyles.reading}>
                <p>{translate(reply.text)}</p>
              </div>
              <div className={chatStyles.actions} role="group" aria-label={t("Acciones ilustradas", "Illustrated actions")}>
                {actions.map(({ icon: Icon, label }) => (
                  <Button
                    asChild
                    key={label}
                    variant="ghost"
                    size={labelled ? "default" : "icon"}
                    className="pointer-events-none"
                  >
                    <span>
                      <Icon aria-hidden="true" />
                      <span className={labelled ? "min-w-0" : "sr-only"}>{label}</span>
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="lcl-reading">
        {t(
          "LCL.2 · A 320 CSS px y con el espaciado personalizado del ensayo, las cuatro acciones explícitas ocuparon varias filas. El coste de espacio observado no demuestra por sí solo mayor comprensión.",
          "LCL.2 · At 320 CSS px with the study’s custom spacing, the four explicit actions occupied multiple rows. The observed spatial cost does not itself establish improved understanding."
        )}
      </p>
    </>
  )
}

export function Portals() {
  const { t } = useLanguage()
  return (
    <div className={columns}>
      {[
        t("Global · pierde el estilo", "Global · style lost"),
        t("A · recorte local", "A · local clipping"),
        t("B · contexto explícito", "B · explicit context"),
      ].map((name, i) => (
        <div key={i} className="grid content-start gap-3">
          <b>{name}</b>
          <span>{i === 1 ? "Panel → Select" : "Panel → body → Select"}</span>
          <div aria-hidden className="min-h-32">
            <div
              className={
                "border border-dashed p-2 " +
                (i === 1 ? "h-24 overflow-hidden" : "")
              }
            >
              <div className="border-2 border-primary p-1">
                {t("Canal", "Channel")} ↓
              </div>
              <div
                className={
                  "mt-2 grid bg-card p-1 " +
                  (i ? "border-2 border-primary" : "border")
                }
              >
                <span>Email</span>
                <span>SMS</span>
              </div>
            </div>
          </div>
          <span>
            {
              [
                t("Borde heredado de body", "Edge inherited from body"),
                t("La opción SMS queda fuera", "SMS falls outside"),
                t(
                  "Borde local y lista completa",
                  "Local edge and complete list"
                ),
              ][i]
            }
          </span>
        </div>
      ))}
    </div>
  )
}
export function ChatViews() {
  const { language, t } = useLanguage()
  return (
    <div className="grid items-start gap-4 @min-[36rem]/study:grid-cols-[3fr_1fr]">
      <Image
        unoptimized
        src={language === "es" ? es : en}
        alt={t(
          "Escritorio con historial junto al hilo y compositor debajo",
          "Desktop with history beside the thread and composer below"
        )}
      />
      <Image
        unoptimized
        src={language === "es" ? mobileEs : mobileEn}
        alt={t(
          "En móvil el hilo ocupa el ancho disponible y el historial se pliega",
          "On mobile the thread takes the available width and history collapses"
        )}
      />
    </div>
  )
}
