import { useContext, useId, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  LocalCompositionContext,
  PreferenceContext,
} from "@/components/adaptive/preferences"
import { Plus } from "lucide-react"
import type {
  EffectivePreferences,
  RequestedPreferences,
} from "@/components/adaptive/preferences"
import { usePreferenceSession } from "./preference-session"
import { useLanguage } from "./language"
import { ChromaticAtlas, ColorGuide, primitives } from "./explore-color"
import data from "./color-inventory.json"
import { SelectionGeometrySpecimen } from "./selection-geometry-specimen"
import { TokenMappingSpecimen } from "./token-mapping-specimen"

type Translate = ReturnType<typeof useLanguage>["t"]
export function foundationLinks(t: Translate) {
  return [
    ["foundation-principles", t("Principios de diseño", "Design Principles")],
    ["foundation-color", "Color"],
    ["foundation-typography", t("Tipografía", "Typography")],
    ["foundation-spacing", t("Espaciado y geometría", "Spacing & Geometry")],
    [
      "foundation-surfaces",
      t("Superficies y límites", "Surfaces & Boundaries"),
    ],
    [
      "foundation-interaction",
      t("Interacción y respuesta", "Interaction & Feedback"),
    ],
    [
      "foundation-preferences",
      t("Preferencias adaptativas", "Adaptive Preferences"),
    ],
    ["foundation-tokens", t("Arquitectura de tokens", "Token Architecture")],
  ] as const
}
function Jump({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a
      className="text-[var(--link-foreground)] underline underline-offset-4"
      href={"#" + to}
    >
      {children}
    </a>
  )
}
function Rows({ items }: { items: string[][] }) {
  return (
    <dl>
      {items.map(([name, body]) => (
        <div
          key={name}
          className="grid gap-1 border-t py-3 sm:grid-cols-[1fr_2fr] sm:gap-6"
        >
          <dt className="font-medium">{name}</dt>
          <dd className="lcl-reading">{body}</dd>
        </div>
      ))}
    </dl>
  )
}
const mappings = {
  standard: ["Standard Light", "light", "standard"],
  dark: ["Standard Dark", "dark", "standard"],
  high: ["High Contrast Light", "light", "high"],
  darkHigh: ["High Contrast Dark", "dark", "high"],
} as const
type Mapping = keyof typeof mappings
const modes = Object.keys(mappings) as Mapping[]

function Comparison({
  mode,
  children,
}: {
  mode: Mapping
  children: ReactNode
}) {
  const [name, scheme, contrast] = mappings[mode]
  const preferences = useContext(PreferenceContext)!
  return (
    <LocalCompositionContext.Provider value={{ scheme }}>
      <PreferenceContext.Provider value={{ ...preferences, contrast }}>
        <figure
          data-standard-light={scheme === "light" ? "" : undefined}
          data-adaptive-scheme={scheme === "dark" ? "dark" : undefined}
          data-contrast={contrast}
          className="grid min-w-0 content-start gap-4 border bg-background p-4 text-foreground"
        >
          <figcaption className="font-semibold">{name}</figcaption>
          {children}
        </figure>
      </PreferenceContext.Provider>
    </LocalCompositionContext.Provider>
  )
}
function ColourExample() {
  const { t } = useLanguage()
  const [checked, setChecked] = useState(true)
  return (
    <div className="grid gap-4 bg-card p-4 text-card-foreground">
      <Label>
        <Checkbox
          checked={checked}
          onCheckedChange={(v) => setChecked(v === true)}
        />
        {t("Avisos por correo", "Email alerts")}
      </Label>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setChecked(true)}>
          {t("Activar", "Enable")}
        </Button>
        <Button variant="secondary" onClick={() => setChecked(false)}>
          {t("Desactivar", "Disable")}
        </Button>
      </div>
    </div>
  )
}
function Colour() {
  const { t } = useLanguage()
  return (
    <>
      <p className="lcl-reading">
        {t(
          "Elige el color por su función. La Neutral Surface Policy mantiene neutros los fondos de lectura y edición para reservar el color para señales concretas.",
          "Choose colour by function. The Neutral Surface Policy keeps reading and editing surfaces neutral so colour can signal specific actions and states."
        )}
      </p>
      <ChromaticAtlas />
      <Rows
        items={[
          ["Neutral", t("Superficies y contenido.", "Surfaces and content.")],
          [
            "Sand",
            t(
              "Acciones secundarias y algunos límites.",
              "Secondary actions and selected boundaries."
            ),
          ],
          [
            "Sea",
            t(
              "Acciones principales, selección y foco.",
              "Primary actions, selection and focus."
            ),
          ],
          [
            "Terracota",
            t(
              "Errores de validación y acciones destructivas.",
              "Validation errors and destructive actions."
            ),
          ],
          [
            "Lime",
            t(
              "Reservada para futuras exploraciones.",
              "Reserved for future exploration."
            ),
          ],
        ]}
      />
      <h4 className="font-semibold">
        {t("Colores semánticos", "Semantic colours")}
      </h4>
      <div className="grid gap-3 md:grid-cols-2">
        {modes.map((mode) => (
          <Comparison key={mode} mode={mode}>
            <ColourExample />
          </Comparison>
        ))}
      </div>
      <p className="lcl-reading">
        {t(
          "En Checkbox, compara la marca con el relleno y el anillo de foco con el fondo exterior. El contraste de esos pares no demuestra la accesibilidad de todo el control ni la conformidad AAA de una página.",
          "In Checkbox, compare the mark with its fill and the focus ring with the outer background. Contrast between these pairs alone cannot establish control accessibility or page-wide AAA conformance."
        )}
      </p>
    </>
  )
}
function Principles() {
  const { t } = useLanguage()
  return (
    <>
      <p className="lcl-reading">
        {t(
          "Una adaptación debe preservar el trabajo en curso. En el formulario, Structured Clarity hace visibles los títulos de grupo y mantiene la nota escrita.",
          "An adaptation should preserve work in progress. In the form, Structured Clarity reveals group headings while keeping the note intact."
        )}
      </p>
      <Rows
        items={[
          [
            t("Accesibilidad desde el diseño", "Accessibility by design"),
            t(
              "Vincula el error al campo con Field. Comprueba también el anuncio y cómo corregirlo.",
              "Associate the error with its field using Field. Also check the announcement and how to recover."
            ),
          ],
          [
            t("Adaptabilidad", "Adaptability"),
            t(
              "Mantén el valor al cambiar de modo. La sesión se reinicia al recargar.",
              "Keep the value through mode changes. Reloading resets the session."
            ),
          ],
          [
            t("El código como fuente de verdad", "Code as source of truth"),
            t(
              "Inspecciona la propiedad en el componente activo. Una muestra aislada omite las capas vecinas.",
              "Inspect the property on the active component. An isolated sample omits adjacent layers."
            ),
          ],
          [
            t(
              "Dirección humana con asistencia de IA",
              "Human-led, AI-assisted"
            ),
            t(
              "Usa IA para contrastar alternativas y reserva la decisión al equipo. Valida la comprensión con personas.",
              "Use AI to compare options and keep decisions with the team. Test understanding with people."
            ),
          ],
          [
            t("Consistencia y escalabilidad", "Consistency and scalability"),
            t(
              "Comparte el foco entre controles. En una opción de Select el trazo se dibuja hacia dentro.",
              "Share focus styling across controls. A Select option draws its outline inward."
            ),
          ],
          [
            t("Transparencia", "Transparency"),
            t(
              "Registra el par, estado y entorno. Una medición de contraste solo describe ese caso.",
              "Record the pair, state and environment. A contrast measurement describes only that case."
            ),
          ],
        ]}
      />
    </>
  )
}
function Typography() {
  const { t } = useLanguage()
  return (
    <>
      <p className="lcl-reading">
        {t(
          "Distinguir caracteres parecidos importa tanto en una etiqueta como en una variable. Sepia usa Atkinson Hyperlegible Next para lectura y Atkinson Hyperlegible Mono para código.",
          "Similar characters need to be distinguishable in labels and variables alike. Sepia uses Atkinson Hyperlegible Next for reading and Atkinson Hyperlegible Mono for code."
        )}
      </p>
      <figure className="grid gap-4 bg-muted p-5">
        <figcaption>
          {t(
            "Escala de interfaz heredada de Tailwind. Los titulares editoriales de la web tienen su propia escala.",
            "Inherited Tailwind interface scale. Editorial headings on the website use a separate scale."
          )}
        </figcaption>
        {[
          "text-xs",
          "text-sm",
          "text-base",
          "text-lg",
          "text-xl",
          "text-2xl",
        ].map((size, i) => (
          <div
            key={size}
            className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-2"
          >
            <span className={size} style={{ fontWeight: 400 + i * 50 }}>
              {t("Guardar borrador", "Save draft")}
            </span>
            <code className="text-sm">
              {size} · {400 + i * 50}
            </code>
          </div>
        ))}
      </figure>
      {Object.entries(data.families).map(([key, { file, weight }]) => (
        <div key={key} className="border-t pt-4">
          <div
            className={
              key.endsWith("mono") ? "font-mono text-3xl" : "font-sans text-3xl"
            }
          >
            Il1 · O0 · B8 · ñÁ <strong>{t("Isla 01", "Island 01")}</strong>
          </div>
          <code className="text-sm">
            --{key} · {weight} · {file}
          </code>
        </div>
      ))}
      <h4 className="font-semibold">
        {t(
          "La misma lectura en dos composiciones fijas",
          "One passage in two fixed layouts"
        )}
      </h4>
      <div className="grid gap-6 md:grid-cols-2">
        {[false, true].map((enhanced) => (
          <div
            key={String(enhanced)}
            data-legibility={enhanced ? "enhanced" : "standard"}
          >
            <strong>{enhanced ? "Structured Clarity" : "Standard"}</strong>
            <div
              className={
                enhanced ? "lcl-reading mt-3 text-base" : "mt-3 text-base"
              }
            >
              <p>
                {t(
                  "Guarda el borrador para continuar más tarde desde este dispositivo.",
                  "Save the draft to continue later on this device."
                )}
              </p>
              <p>
                {t(
                  "Antes de enviar, revisa el nombre y el canal de contacto.",
                  "Before sending, review the name and contact channel."
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className="lcl-reading">
        {t(
          "En .lcl-reading, enhanced limita la línea a 65ch, alinea al inicio, usa interlineado 1,65 y separa párrafos hermanos 1em. En columnas cortas manda el espacio disponible.",
          "In .lcl-reading, enhanced caps lines at 65ch, aligns to start, sets line height to 1.65 and separates sibling paragraphs by 1em. Narrow columns constrain the measure first."
        )}
      </p>
      <div className="grid gap-2">
        <Label htmlFor="type-name">
          {t("Nombre de muestra", "Sample name")}
        </Label>
        <Input id="type-name" defaultValue="Alex" />
      </div>
      <p className="lcl-reading">
        {t(
          "La lectura conserva familia, tamaño y espaciado entre letras. Label e Input mantienen sus estilos de control. Compara los títulos y las descripciones de Card y Dialog en Superficies y límites.",
          "Reading text keeps its family, size and tracking. Label and Input retain their control styles. Compare the Card and Dialog titles and descriptions under Surfaces & Boundaries."
        )}{" "}
      </p>
    </>
  )
}
function Geometry() {
  const { t } = useLanguage()
  const [gap, setGap] = useState(12)
  const [count, setCount] = useState(0)
  return (
    <>
      <p className="lcl-reading">
        {t(
          "El espacio entre controles evita que el foco se recorte o invada un objetivo vecino. La geometría Balanced separa la caja, la marca y el contorno.",
          "Spacing keeps focus from clipping or overlapping adjacent targets. Balanced geometry separates the box, mark and outline."
        )}
      </p>
      <h4 className="font-semibold">
        {t(
          "Espaciado de Tailwind y tamaños de Maia",
          "Tailwind spacing and Maia sizing"
        )}
      </h4>
      <div className="flex flex-wrap gap-5">
        {[1, 2, 4, 6, 8].map((n) => (
          <div key={n}>
            <div
              className="mb-1 h-2 bg-primary"
              style={{ width: "calc(var(--spacing) * " + n + ")" }}
            />
            <code>
              {n} · {n / 4}rem
            </code>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {(
          [
            "xs",
            "sm",
            "default",
            "lg",
            "icon-xs",
            "icon-sm",
            "icon",
            "icon-lg",
          ] as const
        ).map((size) => (
          <Button
            key={size}
            size={size}
            aria-label={
              size.startsWith("icon")
                ? t("Sumar", "Add") + " · " + size
                : undefined
            }
            onClick={() => setCount((n) => n + 1)}
          >
            {size.startsWith("icon") ? <Plus /> : size}
          </Button>
        ))}
      </div>
      <output>
        {t("Pulsaciones", "Presses")} · {count}
      </output>
      <p>
        {t(
          "La altura mínima permite crecer si el texto ocupa varias líneas. Las variantes icon usan una caja cuadrada fija. En orden de menor a mayor, ambas series parten de los pasos 6, 8, 9 y 10.",
          "Minimum height allows wrapped labels to grow. The icon variants use fixed squares. Both series start at steps 6, 8, 9 and 10 in ascending order."
        )}
      </p>
      <h4 className="font-semibold">Balanced Selection Geometry</h4>
      <div className="flex flex-wrap gap-8 py-3">
        <RadioGroup defaultValue="one" aria-label="Radio">
          <Label>
            <RadioGroupItem value="one" />
            Radio
          </Label>
        </RadioGroup>
        {(["default", "sm"] as const).map((size) => (
          <div key={size} className="flex items-center gap-2">
            <Switch size={size} id={"measure-" + size} />
            <Label htmlFor={"measure-" + size}>Switch {size}</Label>
          </div>
        ))}
        <div className="flex items-center gap-2">
          <Checkbox id="measure-check" defaultChecked />
          <Label htmlFor="measure-check">
            {t("Incluir etiqueta", "Include label")}
          </Label>
        </div>
      </div>
      <p className="lcl-reading">
        {t(
          "Con 1rem = 16px, cada paso mide 4px. Checkbox y Radio miden 20 × 20px con marcas de 16 y 10px. Switch mide 40 × 24px con un círculo de 18px y sm mide 32 × 20px con uno de 14px. Comparten geometría en ambos contrastes.",
          "At 1rem = 16px each step is 4px. Checkbox and Radio measure 20 × 20px with 16 and 10px marks. Switch measures 40 × 24px with an 18px thumb and sm measures 32 × 20px with a 14px thumb. Both contrast settings share this geometry."
        )}
      </p>
      <SelectionGeometrySpecimen />
      <p className="lcl-reading">
        {t(
          "La capa visual no amplía el objetivo. En controles de selección habilitados, ::after usa inset de −6px. La etiqueta asociada también activa el control. Comprueba los vecinos y el recorte al reducir el espacio.",
          "The painted layer does not enlarge the target. Enabled selection controls use a −6px inset on ::after. The associated label also activates the control. Check neighbours and clipping as space shrinks."
        )}
      </p>
      <Label htmlFor="measure-gap">
        {t("Separación de prueba", "Trial gap")} · {gap}px
      </Label>
      <input
        id="measure-gap"
        type="range"
        min="0"
        max="32"
        value={gap}
        onChange={(e) => setGap(Number(e.target.value))}
        className="w-full max-w-xs"
      />
      <div className="flex p-3" style={{ gap }}>
        {[1, 2].map((n) => (
          <span className="relative grid" key={n}>
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-[6px] border border-dashed border-foreground"
            />
            <Checkbox aria-label={t("Objetivo ", "Target ") + n} />
          </span>
        ))}
      </div>
      <p>
        {t(
          "Prueba el foco y la pulsación junto al otro control. Las guías son ilustrativas y no fijan una distancia mínima.",
          "Try focusing and pressing each neighbour. The guides illustrate spacing without prescribing a minimum distance."
        )}
      </p>
      <Button
        className="w-fit max-w-full"
        onClick={() => setCount((n) => n + 1)}
      >
        {t(
          "Probar una acción con una etiqueta larga en una columna estrecha",
          "Try an action with a long label in a narrow column"
        )}{" "}
        · {count}
      </Button>
      <p className="lcl-reading">
        {t(
          "Button default parte de min-h-9. El ejemplo separa control y etiqueta con gap-2. Estas medidas proceden de Tailwind. Card usa --card-spacing local para separación y relleno vertical, con los pasos 6 y 4 (sm).",
          "The default Button starts at min-h-9. The example uses gap-2 between controls and labels. These measures come from Tailwind. Card uses local --card-spacing for gap and vertical padding, with steps 6 and 4 (sm)."
        )}{" "}
      </p>
      <details>
        <summary className="cursor-pointer font-medium">
          {t("Radio base y derivados", "Base radius and derivatives")} ·
          --radius · {data.radius}
        </summary>
        {Object.entries(data.radii).map(([key, value]) => (
          <div key={key} className="mt-3 flex items-center gap-3">
            <span
              aria-hidden
              className="size-12 shrink-0 border-2 border-primary"
              style={{ borderRadius: value }}
            />
            <code>
              --{key} = {value}
            </code>
          </div>
        ))}
      </details>
    </>
  )
}
function SurfaceExample() {
  const { t } = useLanguage()
  const id = useId()
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{t("Resumen de actividad", "Activity summary")}</CardTitle>
        <CardDescription className="bg-muted p-2">
          {t(
            "Elige cuándo recibir el resumen.",
            "Choose when to receive your summary."
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Label htmlFor={id}>{t("Frecuencia", "Frequency")}</Label>
        <Select defaultValue="week">
          <SelectTrigger id={id}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">{t("Semanal", "Weekly")}</SelectItem>
            <SelectItem value="month">{t("Mensual", "Monthly")}</SelectItem>
          </SelectContent>
        </Select>
        <Dialog>
          <Tooltip>
            <TooltipTrigger asChild>
              <DialogTrigger asChild>
                <Button variant="outline">
                  {t("Ver contenido", "View contents")}
                </Button>
              </DialogTrigger>
            </TooltipTrigger>
            <TooltipContent>
              {t(
                "Consulta qué incluye el resumen.",
                "Check what the summary includes."
              )}
            </TooltipContent>
          </Tooltip>
          <DialogContent closeLabel={t("Cerrar", "Close")}>
            <DialogTitle>
              {t("Contenido del resumen", "Summary contents")}
            </DialogTitle>
            <DialogDescription>
              {t(
                "Recibirás una lista de tareas pendientes y las últimas entregas.",
                "You’ll receive a list of pending tasks and recent submissions."
              )}
            </DialogDescription>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
function Surfaces() {
  const { t } = useLanguage()
  const dark = usePreferenceSession().scheme === "dark"
  return (
    <>
      <p>
        {t(
          "Sobre --background, Card agrupa el resumen en --card. La ayuda usa --muted y el disparador de Select usa --control-background. Abre la lista, enfoca el botón para ver Tooltip y pulsa para abrir Dialog. Select y Dialog usan --popover. Tooltip invierte el par de fondo y texto.",
          "Against --background, Card groups the summary on --card. Help uses --muted and the Select trigger uses --control-background. Open the list, focus the button for Tooltip and activate it for Dialog. Select and Dialog use --popover. Tooltip reverses the background and text pair."
        )}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Comparison mode={dark ? "dark" : "standard"}>
          <SurfaceExample />
        </Comparison>
        <Comparison mode={dark ? "darkHigh" : "high"}>
          <SurfaceExample />
        </Comparison>
      </div>
      <Rows
        items={[
          [
            "--border",
            t(
              "Estructura. Agrupa el contenido de Card sin indicar una acción.",
              "Structure. Groups Card content without signalling an action."
            ),
          ],
          [
            "--input",
            t(
              "Función. Identifica el control. High Contrast refuerza el perímetro del disparador habilitado.",
              "Function. Identifies the control. High Contrast reinforces the enabled trigger edge."
            ),
          ],
          [
            "--overlay-border",
            t(
              "Superposición. Separa la lista de su entorno. High Contrast añade un contorno a SelectContent.",
              "Overlay. Separates the list from its surroundings. High Contrast adds an outline to SelectContent."
            ),
          ],
        ]}
      />
    </>
  )
}
function Interaction() {
  const { t } = useLanguage()
  const dark = usePreferenceSession().scheme === "dark"
  const [email, setEmail] = useState("ana@")
  const invalid = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
  const [clicks, setClicks] = useState(0)
  return (
    <>
      <p>
        {t(
          "Los estados pueden coincidir. Prueba la misma acción con el puntero, el tacto o el teclado. Ambos botones suman al mismo contador.",
          "States can overlap. Try the same action with a pointer, touch or keyboard. Both buttons increment one counter."
        )}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {(dark
          ? (["dark", "darkHigh"] as const)
          : (["standard", "high"] as const)
        ).map((mode) => (
          <Comparison key={mappings[mode][2]} mode={mode}>
            <Button className="w-fit" onClick={() => setClicks((n) => n + 1)}>
              {t("Sumar uno", "Add one")}
            </Button>
          </Comparison>
        ))}
      </div>
      <p aria-live="polite">
        {t("Activaciones", "Activations")} · {clicks}
      </p>
      <Rows
        items={[
          [
            t("Reposo · rest", "Rest"),
            t(
              "El botón ofrece una acción disponible.",
              "The button offers an available action."
            ),
          ],
          [
            t("Puntero · hover", "Pointer · hover"),
            t(
              "En dispositivos compatibles cambia el fondo de Button o el borde de Input. Mantén una pista visible en reposo para tacto.",
              "On supported devices the Button fill or Input edge changes. Keep a resting cue for touch."
            ),
          ],
          [
            t("Pulsación · active", "Press · active"),
            t(
              "Standard usa sombra interior en Button default. High Contrast cambia la cara y la tinta. El soporte táctil de Button usa data-touch-active. Al soltar termina la señal.",
              "Standard uses an inset shadow on the default Button. High Contrast changes face and ink. Button touch feedback uses data-touch-active. Releasing ends the signal."
            ),
          ],
          [
            t("Teclado · focus-visible", "Keyboard · focus-visible"),
            t(
              "Entra en Radio Group con Tab. Las flechas mueven la selección y Tab sale del grupo. La marca permanece al perder foco.",
              "Tab into Radio Group. Arrows move selection and Tab exits the group. The mark survives focus loss."
            ),
          ],
          [
            t("Error · aria-invalid", "Error · aria-invalid"),
            t(
              "En Input inválido el borde indica error. Con foco visible el anillo exterior identifica la posición del teclado.",
              "On an invalid Input the edge signals error. With visible focus the outer ring locates the keyboard."
            ),
          ],
          [
            t("Deshabilitado · disabled", "Disabled"),
            t(
              "Compara Input de solo lectura, que admite foco, con disabled. Checkbox inactivo conserva su marca. En Button link deshabilitado el borde queda transparente.",
              "Compare focusable read-only Input with disabled Input. A disabled Checkbox retains its mark. Disabled link-style Button keeps a transparent edge."
            ),
          ],
          [
            t("Movimiento", "Motion"),
            t(
              "Reduce el movimiento y repite. Se eliminan transiciones cubiertas y la cara animada de Button. La activación sigue funcionando.",
              "Reduce motion and repeat. Covered transitions and the animated Button face disappear. Activation still works."
            ),
          ],
        ]}
      />
      <fieldset className="grid min-w-0 gap-6 border-y bg-muted p-5">
        <legend className="sr-only">
          {t("Opciones de entrega", "Delivery options")}
        </legend>
        <p>
          {t(
            "Pasa el puntero o usa Tab para enfocar cada control. La marca, el punto y la posición del interruptor indican qué sigue seleccionado.",
            "Hover or press Tab to focus each control. The check mark, dot and switch position show what remains selected."
          )}
        </p>
        <div className="flex flex-wrap gap-6">
          <Label>
            <Checkbox defaultChecked />
            {t("Incluir resumen", "Include summary")}
          </Label>
          <Label>
            <Switch defaultChecked />
            {t("Avisar al terminar", "Notify on completion")}
          </Label>
        </div>
        <RadioGroup
          defaultValue="pdf"
          className="flex flex-wrap gap-6"
          aria-label={t("Formato", "Format")}
        >
          {["PDF", "CSV"].map((format) => (
            <Label key={format}>
              <RadioGroupItem value={format.toLowerCase()} />
              {format}
            </Label>
          ))}
        </RadioGroup>
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="feedback-mail">
          {t("Correo de entrega", "Delivery email")}
        </Label>
        <Input
          id="feedback-mail"
          type="email"
          aria-invalid={invalid}
          aria-describedby={invalid ? "feedback-error" : undefined}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p id="feedback-error" aria-live="polite">
          {invalid &&
            t(
              "Escribe una dirección completa, por ejemplo ana@example.org.",
              "Enter a complete address such as ana@example.org."
            )}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[false, true].map((off) => (
          <div key={String(off)} className="grid gap-2">
            <Label htmlFor={"feedback-" + off}>
              {off
                ? t("Deshabilitado", "Disabled")
                : t("Solo lectura", "Read-only")}
            </Label>
            <Input
              id={"feedback-" + off}
              value="SEP-104"
              disabled={off}
              readOnly={!off}
            />
          </div>
        ))}
      </div>
    </>
  )
}
type Settings = {
  requested: RequestedPreferences
  localPreset?: boolean
  effective: EffectivePreferences
}
function Preferences({ requested, localPreset, effective }: Settings) {
  const { t } = useLanguage()
  const global = usePreferenceSession()
  const clarity = (on: boolean) => (on ? "Structured Clarity" : "Standard")
  const inherit = t("Heredar", "Inherit")
  const labels = [t("Sesión", "Session"), "Local", t("Resultado", "Result")]
  const rows = [
    [
      t("Contraste", "Contrast"),
      global.requested.contrast ?? "standard",
      requested.contrast ?? inherit,
      effective.contrast,
    ],
    [
      t("Claridad", "Clarity"),
      clarity(global.preset),
      localPreset === undefined ? inherit : clarity(localPreset),
      effective.legibility + " + " + effective.presentation,
    ],
    [
      t("Movimiento", "Motion"),
      global.requested.motion ?? "standard",
      requested.motion ?? inherit,
      effective.motion,
    ],
    [t("Esquema", "Scheme"), global.scheme, inherit, global.scheme],
  ]
  return (
    <>
      <p>
        {t(
          "Combina el esquema de la sesión con el contraste de los controles, la claridad de la lectura y el movimiento de las transiciones. Escribe una nota y prueba los ajustes compartidos.",
          "Combine the session colour scheme with control contrast, reading clarity and motion in transitions. Write a note and try the shared settings."
        )}
      </p>
      <fieldset className="grid min-w-0 gap-3 border-y py-5">
        <legend
          className={
            effective.presentation === "explicit" ? "font-semibold" : "sr-only"
          }
        >
          {t("Entrega", "Delivery")}
        </legend>
        <div className="lcl-reading">
          <p>
            {t(
              "La nota acompaña al pedido.",
              "Your note travels with the order."
            )}
          </p>
          <p>
            {t(
              "Indica dónde dejar el paquete si no estás.",
              "Say where to leave the parcel if you’re out."
            )}
          </p>
        </div>
        <Label htmlFor="delivery-note">{t("Nota", "Note")}</Label>
        <Input id="delivery-note" />
        <Label>
          <Switch />
          {t("Avisar al entregar", "Notify on delivery")}
        </Label>
      </fieldset>
      <h4 className="font-semibold">Structured Clarity · Experience Preset</h4>
      <ul className="grid gap-3 sm:grid-cols-2">
        <li>
          <code>Legibility → enhanced</code>
          <p>
            {t(
              "Ajusta los párrafos de lectura.",
              "Adjusts reading paragraphs."
            )}
          </p>
        </li>
        <li>
          <code>Presentation → explicit</code>
          <p>
            {t(
              "Revela títulos de grupo en formularios preparados para ello.",
              "Reveals group labels in forms that support it."
            )}
          </p>
        </li>
      </ul>
      <p>
        {t(
          "La percepción de estos cambios sigue pendiente de evaluación con participantes.",
          "How people perceive these changes still needs participant evaluation."
        )}
      </p>
      <h4 className="font-semibold">
        {t("Cómo se resuelve cada dimensión", "How each dimension is resolved")}
      </h4>
      <ol className="flex flex-wrap gap-3">
        {[
          t("Valor inicial", "Default"),
          "Experience Preset",
          t("Solicitud global o local", "Session or local request"),
          t(
            "Restricción de movimiento del dispositivo",
            "Device motion constraint"
          ),
          t("Valor efectivo", "Effective value"),
        ].map((step, i) => (
          <li key={i}>
            {i > 0 && <span aria-hidden>→ </span>}
            {step}
          </li>
        ))}
      </ol>
      <p>
        {t(
          "Cada paso sustituye al anterior solo si define esa dimensión. La solicitud local prevalece sobre la global. El dispositivo siempre puede exigir menos movimiento. El esquema se gestiona aparte en la sesión.",
          "Each step overrides the previous value only for dimensions it sets. A local request overrides the session request. The device can always require reduced motion. The session handles colour scheme separately."
        )}
      </p>
      <details>
        <summary className="cursor-pointer py-2 font-medium">
          {t("Ver preferencias efectivas", "Inspect effective preferences")}
        </summary>
        <div className="grid gap-4 sm:grid-cols-2">
          {rows.map(([name, ...values]) => (
            <div key={name} className="border-t pt-3">
              <h4 className="font-semibold">{name}</h4>
              <dl>
                {values.map((value, i) => (
                  <div key={i} className="mt-3">
                    <dt className="text-sm text-muted-foreground">
                      {labels[i]}
                      {i === 2 && name === rows[1][0]
                        ? t(
                            " · lectura + presentación",
                            " · reading + presentation"
                          )
                        : ""}
                    </dt>
                    <dd className={i === 2 ? "font-semibold" : ""}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p>
          {global.systemReduced
            ? t("El dispositivo impone reduce.", "The device enforces reduce.")
            : t(
                "El dispositivo permite elegir el movimiento.",
                "The device allows a motion choice."
              )}
        </p>
      </details>
      <p>
        <Jump to="playground-start">
          {t(
            "Combinar ajustes o restaurar la herencia",
            "Combine settings or restore inheritance"
          )}
        </Jump>{" "}
        ·{" "}
        {t(
          "Salir de Sistema borra las excepciones. Recargar reinicia la sesión. El idioma se guarda aparte.",
          "Leaving Design System clears overrides. Reloading resets the session. Language is stored separately."
        )}
      </p>
      <p>
        {t(
          "Al validar una adaptación, comprueba el contenido, el estado, el contexto y las acciones disponibles.",
          "When testing an adaptation, check content, state, context and available actions."
        )}
      </p>
      <strong>
        {t(
          "Cambiar las preferencias no debería obligarte a empezar de nuevo.",
          "Changing preferences should not require starting over."
        )}
      </strong>
    </>
  )
}
function Architecture() {
  const { t } = useLanguage()
  const [mode, setMode] = useState<Mapping>("standard")
  const [n, setN] = useState(0)
  const source = data.roles
    .flatMap((g) => g.items)
    .find((r) => r.name === "primary")![mode]
  return (
    <>
      <p>
        {t(
          "Sigue el fondo de Button default desde la primitiva hasta el botón en reposo.",
          "Trace the resting background of Button default from primitive to rendered button."
        )}
      </p>
      <fieldset className="flex min-w-0 flex-wrap gap-4">
        <legend className="mb-2 font-medium">
          {t("Consultar asignación", "Inspect mapping")}
        </legend>
        {modes.map((m) => (
          <label key={m} className="flex items-center gap-2">
            <input
              type="radio"
              name="mapping"
              checked={mode === m}
              onChange={() => setMode(m)}
            />
            {mappings[m][0]}
          </label>
        ))}
      </fieldset>
      <Comparison mode={mode}>
        <TokenMappingSpecimen source={source} value={primitives[source]}>
          <Button className="w-fit" onClick={() => setN((v) => v + 1)}>
            {t("Añadir", "Add")} · {n}
          </Button>
        </TokenMappingSpecimen>
      </Comparison>
      <strong>
        {t(
          "El valor cambia. La responsabilidad se mantiene.",
          "The value changes. The responsibility remains."
        )}
      </strong>
      <h4 className="font-semibold">
        Constrained Hybrid Role-based Architecture
      </h4>
      <p>
        {t(
          "Compartir por defecto. Especializar cuando sea necesario.",
          "Shared by default. Specialized when necessary."
        )}
      </p>
      <Rows
        items={[
          [
            t("Rol semántico compartido", "Shared semantic token"),
            t(
              "--ring identifica el foco en Button e Input.",
              "--ring identifies focus in Button and Input."
            ),
          ],
          [
            t("Token de componente", "Component token"),
            t(
              "--switch-track-off y --switch-thumb distinguen la pista apagada y el indicador móvil.",
              "--switch-track-off and --switch-thumb distinguish the inactive track and moving thumb."
            ),
          ],
          [
            t("Variable CSS privada", "Private CSS variable"),
            t(
              "--_button-active-fill resuelve el relleno de pulsación dentro de Button.",
              "--_button-active-fill resolves the pressed fill inside Button."
            ),
          ],
          [
            t("Valor derivado", "Derived value"),
            "--radius-xl = " + data.radii["radius-xl"],
          ],
          [
            t("Fundamento heredado", "Inherited foundation"),
            t("Escala de espaciado de Tailwind.", "Tailwind spacing scale."),
          ],
          [
            t("Decisión visual local", "Local visual decision"),
            t("Esquinas de 6px en Checkbox.", "6px corners on Checkbox."),
          ],
          [
            t("Comportamiento", "Behaviour"),
            t(
              "Escape cierra Dialog y devuelve el foco.",
              "Escape closes Dialog and restores focus."
            ),
          ],
        ]}
      />
      <strong>
        {t(
          "No todas las decisiones de diseño necesitan un token.",
          "Not every design decision needs a token."
        )}
      </strong>
      <p>
        {t(
          "Después de las dependencias, globals.css importa las capas de Sepia en este orden.",
          "After dependencies, globals.css imports Sepia styles in this order."
        )}
      </p>
      <code>
        primitives.css → semantic.css → component-states.css →
        adaptive-states.css
      </code>
      <pre className="bg-muted p-4 text-sm whitespace-pre-wrap">
        <code>
          {
            ".adaptive-button-default {\n  background: var(--primary);\n  color: var(--primary-foreground);\n}"
          }
        </code>
      </pre>
      <p>
        {t(
          "En globals.css, Tailwind expone el mismo rol para bg-primary.",
          "In globals.css, Tailwind exposes the same role for bg-primary."
        )}
      </p>
      <code>{"@theme inline { --color-primary: var(--primary); }"}</code>
      <p>
        {t(
          "La correspondencia con Figma está prevista. La biblioteca aún no está disponible.",
          "Figma mapping is planned. The library is not available yet."
        )}
      </p>
    </>
  )
}
export function Foundations(props: Settings) {
  const { t } = useLanguage()
  const links = foundationLinks(t)
  const content = [
    <Principles key="principles" />,
    <Colour key="color" />,
    <Typography key="type" />,
    <Geometry key="geometry" />,
    <Surfaces key="surfaces" />,
    <Interaction key="interaction" />,
    <Preferences key="preferences" {...props} />,
    <Architecture key="tokens" />,
  ]
  return (
    <>
      <section
        id="foundations"
        tabIndex={-1}
        aria-labelledby="foundations-title"
        className="scroll-mt-6 [overflow-wrap:anywhere]"
      >
        <h2
          id="foundations-title"
          className="mb-8 text-4xl font-semibold tracking-tight"
        >
          {t("Fundamentos", "Foundations")}
        </h2>
        {links.map(([key, title], i) => (
          <section
            key={key}
            id={key}
            tabIndex={-1}
            aria-labelledby={key + "-title"}
            className="grid scroll-mt-6 gap-6 border-t pt-8 pb-12 [&>p]:max-w-[42rem]"
          >
            <div className="flex items-baseline gap-4">
              <span
                aria-hidden
                className="font-mono text-sm text-[var(--link-foreground)]"
              >
                0{i + 1}
              </span>
              <h3
                id={key + "-title"}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {title}
              </h3>
            </div>
            {content[i]}
          </section>
        ))}
      </section>
      <section
        id="tokens"
        tabIndex={-1}
        className="grid min-w-0 scroll-mt-6 gap-5 [overflow-wrap:anywhere]"
      >
        <h2 className="text-4xl font-semibold tracking-tight">
          {t("Tokens de diseño", "Design Tokens")}
        </h2>
        <p className="max-w-prose">
          {t(
            "Una primitiva define un valor. El rol semántico elige la primitiva según el esquema y el contraste. El estilo del componente aplica ese rol a una propiedad concreta.",
            "A primitive defines a value. A semantic role selects the primitive for a scheme and contrast setting. Component styles apply the role to a specific property."
          )}
        </p>
        <ColorGuide />
      </section>
    </>
  )
}
