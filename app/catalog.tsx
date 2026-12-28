import { useState } from "react"
import { useLanguage } from "./language"
import specimens from "./catalog-specimens.module.css"
import {
  Code,
  Controls,
  Note,
  Pick,
  Preview,
  Toggle,
  row,
  stack,
  variants,
  sizes,
} from "./catalog-tools"
import { Plus, Copy, RotateCw, ThumbsUp, ThumbsDown, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardAction,
  CardFooter,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export const catalog = [
  ["button", "Button", Actions],
  ["input", "Input", Single],
  ["textarea", "Textarea", Multi],
  ["label", "Label", Labels],
  ["checkbox", "Checkbox", Checks],
  ["radio-group", "Radio Group", Radios],
  ["switch", "Switch", Settings],
  ["select", "Select", Channels],
  ["dialog", "Dialog", Profile],
  ["tooltip", "Tooltip", Tools],
  ["card", "Card", Cards],
  ["badge", "Badge", Badges],
] as const

const buttonSizes = [
  "xs",
  "sm",
  "default",
  "lg",
  "icon-xs",
  "icon-sm",
  "icon",
  "icon-lg",
] as const
function Actions() {
  const { t } = useLanguage()
  const [variant, setVariant] = useState<(typeof variants)[number]>("default")
  const [size, setSize] = useState<(typeof buttonSizes)[number]>("default")
  const [label, setLabel] = useState<string>()
  const [icon, setIcon] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [count, setCount] = useState(0)
  const only = size.startsWith("icon")
  const add = t("Añadir tarea", "Add task")
  const name = label?.trim() || add
  const quoted = "{" + JSON.stringify(name) + "}"
  const press = () => setCount((n) => n + 1)
  const examples = [
    t("Guardar cambios", "Save changes"),
    t("Editar perfil", "Edit profile"),
    t("Cancelar", "Cancel"),
    t("Más opciones", "More options"),
    t("Eliminar cuenta", "Delete account"),
    t("Ver detalles", "Show details"),
  ]
  const intents = [
    t("Acción principal", "Main action"),
    t("Acción con límite visible", "Visible boundary"),
    t("Alternativa", "Alternative"),
    t("Acción discreta", "Low emphasis"),
    t("Acción irreversible", "Irreversible action"),
    t("Acción en línea", "Inline action"),
  ]
  return (
    <>
      <Preview
        intro={t(
          "Permite ejecutar acciones mediante una representación visual coherente y adaptable. Sus variantes establecen diferentes niveles de importancia, mientras que sus estados proporcionan feedback sobre la interacción y la disponibilidad de la acción.",
          "Allows users to perform actions through a consistent and adaptable visual representation. Its variants establish different levels of importance, while interaction states communicate feedback and availability."
        )}
      >
        <div className={specimens.preview}>
          <Button
            id="configured-button"
            variant={variant}
            size={size}
            disabled={disabled}
            aria-label={only ? name : undefined}
            onClick={press}
          >
            {(only || icon) && <Plus aria-hidden />}
            {!only && name}
          </Button>
          <output>
            {t("Pulsaciones: ", "Activations: ")}
            {count}
          </output>
        </div>
        <Controls>
          <Pick
            id="action-variant"
            label="Variant"
            options={variants}
            value={variant}
            set={setVariant}
          />
          <Pick
            id="action-size"
            label="Size"
            options={buttonSizes}
            value={size}
            set={setSize}
          />
          <Field
            id="action-name"
            label={only ? t("Nombre accesible", "Accessible name") : "Label"}
          >
            {(p) => (
              <Input
                {...p}
                value={label ?? add}
                placeholder={add}
                onChange={(e) => setLabel(e.target.value)}
              />
            )}
          </Field>
          {!only && (
            <Toggle
              id="action-icon"
              label={t("Icono", "Icon")}
              value={icon}
              set={setIcon}
            />
          )}
          <Toggle
            id="action-disable"
            label="Disabled"
            value={disabled}
            set={setDisabled}
          />
          <Button
            variant="outline"
            onClick={() => {
              setLabel(undefined)
              setIcon(false)
              setDisabled(false)
              setSize("default")
              setVariant("default")
              setCount(0)
            }}
          >
            {t("Restablecer", "Reset")}
          </Button>
        </Controls>
        <Code
          title={t("Configuración actual", "Current configuration")}
        >{`<Button type="button" variant="${variant}" size="${size}"${disabled ? " disabled" : ""}${only ? " aria-label=" + quoted : ""}>
  ${only || icon ? '<Plus aria-hidden="true" />' : ""}${only ? "" : quoted}
</Button>`}</Code>
      </Preview>
      <Note
        title={t(
          "Una acción, distintas prioridades",
          "Different priorities for actions"
        )}
      >
        <p>
          {t(
            "Estas acciones de ejemplo solo suman pulsaciones. Elige el énfasis según la tarea.",
            "These sample actions only count activations. Choose emphasis to suit the task."
          )}
        </p>
        <ul data-variants="" className={specimens.variants} role="list">
          {variants.map((v, i) => (
            <li className={specimens.variant} key={v}>
              <code>{v}</code>
              <div className={specimens.variantButton}>
                <Button variant={v} onClick={press}>
                  {examples[i]}
                </Button>
              </div>
              <span className={specimens.variantIntent}>{intents[i]}</span>
            </li>
          ))}
        </ul>
      </Note>
      <Note title={t("Tamaños y ajuste de línea", "Sizes and wrapping")}>
        <p>
          {t(
            "Con 1 rem = 16 px, cada par indica la altura mínima del texto y el lado fijo del botón de icono.",
            "At 1 rem = 16 px, each pair gives the minimum text button height and the fixed icon button side."
          )}
        </p>
        <div className={specimens.sizeAtlas} data-button-sizes="">
          <ul className={specimens.sizeList} role="list">
            {[24, 32, 36, 40].map((n, i) => (
              <li key={n} className={specimens.sizeRow}>
                <div className={specimens.sizeLabel}>
                  <code>{buttonSizes[i]}</code>
                  <span>{n} px</span>
                </div>
                <div className={specimens.sizePair}>
                  <div className={specimens.sizeText}>
                    <Button size={buttonSizes[i]} onClick={press}>
                      {add}
                    </Button>
                  </div>
                  <div className={specimens.sizeIcon}>
                    <Button
                      size={buttonSizes[i + 4]}
                      aria-label={add + " · " + buttonSizes[i + 4]}
                      onClick={press}
                    >
                      <Plus aria-hidden />
                    </Button>
                    <code>{buttonSizes[i + 4]}</code>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p aria-hidden="true" className="font-mono">
          {t("Pulsaciones", "Activations")} · {count}
        </p>
        <Button variant="secondary" className="max-w-40" onClick={press}>
          {t(
            "Guardar todos los cambios del perfil",
            "Save all changes to your profile"
          )}
        </Button>
      </Note>
      <Note
        title={t(
          "Mantén pulsado para comparar Active",
          "Press and hold to compare Active"
        )}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {(["standard", "high"] as const).map((c) => (
            <div
              key={c}
              data-contrast={c}
              className="grid content-start justify-items-start gap-3 border-y bg-background p-5 text-foreground"
            >
              {c === "high" ? "High Contrast" : "Standard"}
              <Button onClick={press}>
                <Plus aria-hidden />
                {add}
              </Button>
            </div>
          ))}
        </div>
        <p>
          {t(
            "Standard usa profundidad interior según la variante. High Contrast cambia la superficie activa y escala solo esa capa a 0,96. El retroceso se limita en superficies grandes. Texto, icono y caja interactiva mantienen su tamaño. link, Reduced Motion y Forced Colors prescinden de esa escala.",
            "Standard uses inset depth depending on the variant. High Contrast changes the active surface and scales only that layer to 0.96, limiting retreat on large surfaces. Text, icon and hit box keep their size. link, Reduced Motion and Forced Colors skip this scaling."
          )}
        </p>
        <p>
          {t(
            "Integra useButtonTouchFeedback en la composición anfitriona para dar respuesta táctil. La activación sigue siendo nativa.",
            "Integrate useButtonTouchFeedback in the host composition for touch feedback. Activation stays native."
          )}
        </p>
        <p>
          {t(
            "Usa Button para actuar y un enlace para navegar. link conserva la semántica subyacente. Separa los objetivos y da un nombre accesible a cada icono de acción.",
            "Use Button for actions and anchors for navigation. link preserves the underlying semantics. Space targets apart and name every icon action."
          )}
        </p>
      </Note>
      <Code>{`<>
  <Button type="submit">${examples[0]}</Button>

  <Button variant="link" asChild>
    <a href="#formulario">${t("Ir al formulario", "Go to form")}</a>
  </Button>

  <Button size="icon" aria-label="${add}">
    <Plus aria-hidden="true" />
  </Button>
</>`}</Code>
    </>
  )
}

function Single() {
  return <Editor multi={false} />
}
function Multi() {
  return <Editor multi />
}
const modes = ["Default", "Invalid", "Read-only", "Disabled"] as const
function Editor({ multi }: { multi: boolean }) {
  const { t } = useLanguage()
  const id = multi ? "textarea" : "input"
  const [mode, setMode] = useState<(typeof modes)[number]>("Default")
  const [type, setType] = useState("text")
  const [hint, setHint] = useState(true)
  const [value, setValue] = useState("")
  const label = multi
    ? t("Mensaje", "Message")
    : t("Dato de contacto", "Contact detail")
  const props = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValue(e.target.value),
    disabled: mode === "Disabled",
    readOnly: mode === "Read-only",
  }
  return (
    <>
      <Preview
        intro={
          multi
            ? t(
                "Permite introducir y editar contenido de varias líneas. Cambia las preferencias mientras escribes para comprobar que se conserva el texto.",
                "Enter and edit multiple lines. Change preferences as you write to check that the text stays in place."
              )
            : t(
                "Permite introducir y editar información en una única línea de texto. Sus señales visuales ayudan a identificar el campo, comprender su disponibilidad y reconocer situaciones que requieren atención.",
                "Allows users to enter and edit information in a single line of text. Its visual cues help identify the field, understand its availability and recognise situations that require attention."
              )
        }
      >
        <div
          className={specimens.editorField + (multi ? " " + specimens.editorMulti : "")}
          data-editor-specimen={id}
        >
          <Field
            id={id + "-default"}
            label={label}
            description={
              hint && t("Utiliza datos ficticios.", "Use fictional details.")
            }
            error={
              mode === "Invalid" &&
              t("Revisa el contenido del campo.", "Check the field contents.")
            }
          >
            {(p) =>
              multi ? (
                <Textarea {...p} {...props} />
              ) : (
                <Input {...p} {...props} type={type} />
              )
            }
          </Field>
        </div>
        <Controls>
          {!multi && (
            <Pick
              id="input-type"
              label={t("Tipo HTML", "HTML type")}
              options={["text", "email", "password", "tel"]}
              value={type}
              set={setType}
            />
          )}
          <Pick
            id={id + "-state"}
            label={t("Estado", "State")}
            options={modes}
            value={mode}
            set={setMode}
          />
          <Toggle
            id={id + "-hint"}
            label={t("Texto de ayuda", "Supporting text")}
            value={hint}
            set={setHint}
          />
          {multi && (
            <Button
              variant="outline"
              disabled={props.disabled || props.readOnly}
              onClick={() =>
                setValue(
                  (v) =>
                    v +
                    (v ? "\n" : "") +
                    t(
                      "Necesito cambiar el horario de entrega. ¿Podéis confirmar si hay disponibilidad el jueves por la tarde?\nGracias por avisarme antes de la visita.\n\nLa dirección de entrega es la misma que figura en mi solicitud. Si ese horario no está disponible, puedo recibir el paquete el viernes por la mañana.",
                      "I need to change the delivery time. Could you confirm availability on Thursday afternoon?\nPlease let me know before visiting.\n\nThe delivery address is the one listed in my request. If that time is unavailable, I can receive the package on Friday morning."
                    )
                )
              }
            >
              {t("Insertar texto largo", "Insert long text")}
            </Button>
          )}
        </Controls>
      </Preview>
      {multi ? (
        <Note
          title={t("La altura sigue al contenido", "Content-driven geometry")}
        >
          {t(
            "La altura mínima es 4 rem (64 px con una raíz de 16 px). En navegadores compatibles, field-sizing: content permite crecer con el texto. En otros puede ser necesario desplazarse. Foco y validación siguen el patrón de Input.",
            "Minimum height is 4 rem (64 px at a 16 px root). Browsers supporting field-sizing: content allow growth with text. Others may require scrolling. Focus and validation follow Input."
          )}
        </Note>
      ) : (
        <Validation />
      )}
      <Code>
        {multi
          ? `<Field id="message" label="${label}">
  {props => <Textarea {...props} name="message" />}
</Field>`
          : `<Field id="contact" label="${label}">
  {props => <Input {...props} />}
</Field>`}
      </Code>
      {!multi && (
        <Code title={t("Validación", "Validation")}>
          {`function Email() {
  const [invalid, setInvalid] = useState(false)
  return (
    <Field id="email" label="Email"
      description="ana@example.org"
      error={invalid && "${t("Revisa el correo", "Check your email")}"}>
      {props => <Input {...props} type="email"
        onChange={e => setInvalid(!e.currentTarget.validity.valid)} />}
    </Field>
  )
}`}
        </Code>
      )}
    </>
  )
}
function Validation() {
  const { t } = useLanguage()
  const [invalid, set] = useState(false)
  return (
    <>
      <Note
        title={t(
          "Foco y validación simultáneos",
          "Focus and validation together"
        )}
      >
        <p>
          {t(
            "Escribe ana, sal con Tab y vuelve con Mayús + Tab. Observa cómo coexisten las señales. Completa @example.org para corregir el error.",
            "Type ana, Tab away and Shift + Tab back. Observe how the cues coexist. Add @example.org to correct the error."
          )}
        </p>
        <div className={specimens.validationSpecimen} data-validation-specimen="">
          <div className={specimens.validationLayout}>
            <div className={specimens.validationField}>
              <Field
                id="input-invalid"
                label="Email"
                description={t(
                  "Ejemplo: ana@example.org",
                  "Example: ana@example.org"
                )}
                error={
                  invalid && (
                    <span role="alert">
                      {t(
                        "Introduce una dirección completa.",
                        "Enter a complete email address."
                      )}
                    </span>
                  )
                }
              >
                {(p) => (
                  <Input
                    {...p}
                    type="email"
                    onChange={(e) => set(!e.currentTarget.validity.valid)}
                  />
                )}
              </Field>
            </div>
            <dl className={specimens.validationLegend}>
              <div>
                <span className={specimens.validationMark} aria-hidden="true" />
                <dt>{t("Borde de error", "Error boundary")}</dt>
                <dd><code>--validation-border</code></dd>
              </div>
              <div>
                <span
                  className={specimens.validationMark + " " + specimens.focusMark}
                  aria-hidden="true"
                />
                <dt>{t("Anillo de foco", "Focus ring")}</dt>
                <dd><code>--ring</code></dd>
              </div>
            </dl>
          </div>
        </div>
        <p>
          {t(
            "El render prop de Field entrega id, aria-describedby y aria-invalid. Pásalos al control para vincular etiqueta, ayuda y error. Los hijos directos no los reciben automáticamente.",
            "The Field render prop supplies id, aria-describedby and aria-invalid. Spread them on the control to connect the label, hint and error. Direct children do not receive them automatically."
          )}
        </p>
      </Note>
      <Note title={t("Solo lectura y deshabilitado", "Read-only and disabled")}>
        <p>
          {t(
            "High Contrast refuerza el borde habilitado de 1 a 2 px y resta 1 px de padding por lado. Compara los dos campos con el mismo valor.",
            "High Contrast increases the enabled border from 1 to 2 px and removes 1 px of padding per side. Compare the two fields with the same value."
          )}
        </p>
        <div className={specimens.availability} data-input-availability="">
          <div>
            <Field id="input-readonly" label="Read-only">
              {(p) => <Input {...p} readOnly value="Ana" />}
            </Field>
            <p>{t("Admite foco y copia.", "Allows focus and copying.")}</p>
          </div>
          <div>
            <Field id="input-disabled" label="Disabled">
              {(p) => <Input {...p} disabled value="Ana" />}
            </Field>
            <p>{t("Fuera del recorrido con Tab.", "Skipped in the Tab order.")}</p>
          </div>
        </div>
        <Field id="input-file" label={t("Archivo local", "Local file")}>
          {(p) => <Input {...p} type="file" />}
        </Field>
      </Note>
    </>
  )
}
function Labels() {
  const { t } = useLanguage()
  const name = t("Nombre", "Name"),
    alerts = t("Avisos", "Alerts")
  return (
    <>
      <Preview
        intro={t(
          "Identifica el dato solicitado. Pulsa cada etiqueta para enfocar el campo o cambiar su valor.",
          "Identifies the information requested. Click each label to focus the field or toggle its value."
        )}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className={stack}>
            <span>{t("Solo placeholder", "Placeholder alone")}</span>
            <Input aria-label={name} placeholder={name} />
          </div>
          <Field id="label-target" label={name}>
            {(p) => <Input {...p} placeholder="Ana" />}
          </Field>
        </div>
        <div className={row}>
          <Field horizontal id="label-check" label={alerts}>
            {(p) => <Checkbox {...p} />}
          </Field>
          <Field horizontal id="label-switch" label={t("Sonido", "Sound")}>
            {(p) => <Switch {...p} />}
          </Field>
        </div>
      </Preview>
      <p>
        {t(
          "Al escribir desaparece el placeholder. La etiqueta asociada mediante htmlFor e id permanece visible y amplía la zona de activación. Esta claridad explícita complementa Structured Clarity sin depender de un cambio tipográfico.",
          "Typing hides the placeholder. A label paired through htmlFor and id stays visible and extends the activation area. This supports Structured Clarity independently of typography."
        )}
      </p>
      <Code>{`<>
  <Label htmlFor="name">${name}</Label>
  <Input id="name" />
  <Checkbox id="alerts" />
  <Label htmlFor="alerts">${alerts}</Label>
</>`}</Code>
    </>
  )
}

function Checks() {
  const { t } = useLanguage()
  const labels = [
    t("Actualizaciones de producto", "Product updates"),
    t("Avisos por correo", "Email notifications"),
    t("Boletín mensual", "Monthly newsletter"),
  ]
  const all = t("Todas las notificaciones", "All notifications")
  const [values, set] = useState([false, true, false])
  const group =
    values.every(Boolean) || (values.some(Boolean) ? "indeterminate" : false)
  return (
    <>
      <Preview
        intro={t(
          "Cada opción conserva su valor de forma independiente. Cambia una opción y observa cómo se actualiza el conjunto.",
          "Each option holds its own value. Change one and watch the group update."
        )}
      >
        <div className={specimens.selectionSample}>
          <Field
            id="check-default"
            horizontal
            label={t("Recibir novedades", "Receive news")}
          >
            {(p) => <Checkbox {...p} />}
          </Field>
          <fieldset className={specimens.selectionGroup} data-checkbox-group="">
            <legend className="mb-3 font-medium">
              {t("Notificaciones", "Notifications")}
            </legend>
            <div className={specimens.selectionParent}>
              <Field id="check-partial" horizontal label={all}>
                {(p) => (
                  <Checkbox
                    {...p}
                    checked={group}
                    onCheckedChange={(v) => set(values.map(() => v === true))}
                  />
                )}
              </Field>
            </div>
            <div className={specimens.selectionChildren}>
              {[0, 1, 2].map((i) => (
                <Toggle
                  key={i}
                  id={"check-" + i}
                  label={labels[i]}
                  value={values[i]}
                  set={(v) => set(values.map((old, j) => (j === i ? v : old)))}
                />
              ))}
            </div>
          </fieldset>
        </div>
      </Preview>
      <Field
        horizontal
        id="check-invalid"
        label={t(
          "Muestra de validación · Invalid",
          "Validation sample · Invalid"
        )}
      >
        {(p) => <Checkbox {...p} aria-invalid="true" />}
      </Field>
      <Note title="Unchecked · Checked · Indeterminate">
        <p>
          {t(
            "Ninguna, todas o algunas. La composición calcula el valor persistente del conjunto. Prueba Hover, mantén pulsado para Active y usa Tab para Focus. La marca interior sigue indicando el valor durante la interacción.",
            "None, all or some. The composition derives the persistent group value. Hover, hold for Active and Tab for Focus. The inner mark still communicates the value during interaction."
          )}
        </p>
        <dl className="grid gap-2">
          {[
            [
              "--selection / --selection-foreground",
              t("Superficie y marca", "Surface and mark"),
            ],
            [
              "--selection-hover / --selection-active",
              t("Capa exterior de 4 px", "4 px outer layer"),
            ],
            [
              "--ring",
              t(
                "Foco de 2 px con separación de 2 px",
                "2 px focus with a 2 px offset"
              ),
            ],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>
                <code>{k}</code>
              </dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p>
          {t(
            "Caja de 20 × 20 px, marca de 16 px y radio local de 6 px. Al habilitarse, ::after usa inset: -6px. Comprueba el área efectiva y la separación en cada composición.",
            "20 × 20 px box, 16 px mark and 6 px corner radius. When enabled, ::after uses inset: -6px. Check actual target area and spacing in each composition."
          )}
        </p>
        <div className={specimens.availability} data-selection-availability="checkbox">
          {[true, false].map((v) => (
            <div key={String(v)}>
              <Field
                id={v ? "check-disabled" : "check-off"}
                horizontal
                label={v ? "Checked · Disabled" : "Unchecked · Disabled"}
              >
                {(p) => <Checkbox {...p} disabled checked={v} />}
              </Field>
            </div>
          ))}
        </div>
        <p>
          {t(
            "Sepia opta por mantener legible el valor incluso cuando ya no se puede cambiar.",
            "Sepia aims to keep the value legible even when it cannot be changed."
          )}
        </p>
      </Note>
      <Code>{`function Notifications() {
  const [values, set] = useState([true, false])
  const labels = ${JSON.stringify(labels.slice(0, 2))}
  const group = values.every(Boolean) ||
    (values.some(Boolean) ? "indeterminate" : false)
  return <fieldset>
    <legend>${t("Notificaciones", "Notifications")}</legend>
    <Checkbox id="all" checked={group}
      onCheckedChange={v => set(values.map(() => v === true))} />
    <Label htmlFor="all">${all}</Label>
    {values.map((value, i) => <div key={i}>
      <Checkbox id={"option-"+i} checked={value}
        onCheckedChange={v => set(values.map((old,j) => i === j ? v === true : old))} />
      <Label htmlFor={"option-"+i}>{labels[i]}</Label>
    </div>)}
  </fieldset>
}`}</Code>
    </>
  )
}
function Radios() {
  const { t } = useLanguage()
  const [horizontal, orient] = useState(false),
    [disabled, disable] = useState(false)
  const [value, set] = useState("daily")
  const title = t("Frecuencia de avisos", "Notification frequency")
  const options = [
    t("Cada día", "Daily"),
    t("Cada semana", "Weekly"),
    t("Cada mes", "Monthly"),
    t("Nunca", "Never"),
  ]
  return (
    <>
      <Preview
        intro={t(
          "Selecciona una sola alternativa entre opciones relacionadas. Usa Checkbox cuando las respuestas sean independientes.",
          "Choose one of several related options. Use Checkbox for independent answers."
        )}
      >
        <div className={specimens.selectionSample + (horizontal ? " " + specimens.selectionWide : "")}>
          <span id="frequency" className={specimens.selectionHeading}>{title}</span>
          <RadioGroup
            aria-labelledby="frequency"
            orientation={horizontal ? "horizontal" : "vertical"}
            className={horizontal ? row : stack}
            disabled={disabled}
            value={value}
            onValueChange={set}
          >
            {["daily", "weekly", "monthly", "never"].map((v, i) => (
              <Field key={v} horizontal id={"radio-" + v} label={options[i]}>
                {(p) => <RadioGroupItem {...p} value={v} />}
              </Field>
            ))}
          </RadioGroup>
        </div>
        <Controls>
          <Toggle
            id="radio-layout"
            label="Horizontal"
            value={horizontal}
            set={orient}
          />
          <Toggle
            id="radio-disable"
            label="Disabled"
            value={disabled}
            set={disable}
          />
        </Controls>
      </Preview>
      <Note title={t("Recorrido con teclado", "Keyboard navigation")}>
        <p>
          {t(
            "Tab entra por la selección. Usa ↑ y ↓ en vertical o ← y → en horizontal para mover el foco y seleccionar. Tab sale del grupo. Al volver, la selección permanece.",
            "Tab enters at the selection. Use ↑ and ↓ vertically or ← and → horizontally to move focus and select. Tab leaves the group. Return to find the same selection."
          )}
        </p>
        <p>
          {t(
            "El modelo de Checkbox se aplica a un círculo de 20 px y un punto de 10 px. Activa Disabled para comprobar que el punto permanece.",
            "The Checkbox feedback model applies to a 20 px circle with a 10 px dot. Turn on Disabled to see the dot remain."
          )}
        </p>
      </Note>
      <Code>{`<>
<span id="frequency">${title}</span>
<RadioGroup aria-labelledby="frequency" orientation="vertical" defaultValue="daily">
  <RadioGroupItem id="daily" value="daily" />
  <Label htmlFor="daily">${options[0]}</Label>
  <RadioGroupItem id="weekly" value="weekly" />
  <Label htmlFor="weekly">${options[1]}</Label>
</RadioGroup>
</>`}</Code>
    </>
  )
}
function Settings() {
  const { t } = useLanguage()
  const [size, resize] = useState<(typeof sizes)[number]>("default"),
    [disabled, disable] = useState(false),
    [on, set] = useState(false)
  const label = t("Notificaciones por correo", "Email notifications")
  return (
    <>
      <Preview
        intro={t(
          "Activa o desactiva un ajuste. Mantén su etiqueta estable. Switch encaja especialmente bien con cambios inmediatos y Checkbox con opciones que se envían juntas.",
          "Turn a setting on or off. Keep its label stable. Switch suits immediate changes and Checkbox suits choices submitted together."
        )}
      >
        <div className={specimens.selectionSample + " " + specimens.selectionCompact}>
          <Field horizontal label={label} id="switch-default">
            {(p) => (
              <Switch
                {...p}
                size={size}
                disabled={disabled}
                checked={on}
                onCheckedChange={set}
              />
            )}
          </Field>
        </div>
        <Controls>
          <Pick
            id="switch-size"
            label="Size"
            options={sizes}
            value={size}
            set={resize}
          />
          <Toggle
            id="switch-disable"
            label="Disabled"
            value={disabled}
            set={disable}
          />
        </Controls>
      </Preview>
      <Note title="default · 40 × 24 / 18 px · sm · 32 × 20 / 14 px">
        <p>
          {t(
            "El track cambia de color y el thumb cambia de extremo, con 2 px nominales de margen. La capa exterior responde al puntero. Reduced Motion elimina la transición y Disabled conserva la posición.",
            "The track changes colour and the thumb moves between ends with a nominal 2 px gap. The outer layer responds to the pointer. Reduced Motion removes the transition and Disabled retains position."
          )}
        </p>
        <Field
          horizontal
          label={t("Sonido · sm", "Sound · sm")}
          id="switch-small"
        >
          {(p) => <Switch {...p} size="sm" defaultChecked />}
        </Field>
        <div className={specimens.availability} data-selection-availability="switch">
          <div>
            <Field horizontal label="On · Disabled" id="switch-on-disabled">
              {(p) => <Switch {...p} checked disabled />}
            </Field>
          </div>
          <div>
            <Field horizontal label="Off · Disabled" id="switch-disabled">
              {(p) => <Switch {...p} disabled />}
            </Field>
          </div>
        </div>
      </Note>
      <Code title={t("Básico", "Basic")}>{`<>
  <Switch id="mail" />
  <Label htmlFor="mail">${label}</Label>
</>`}</Code>
      <Code title={t("Controlado", "Controlled")}>{`function Mail() {
  const [on, setOn] = useState(false)
  return <Field horizontal id="updates" label="${label}">
    {p => <Switch {...p} checked={on} onCheckedChange={setOn} />}
  </Field>
}`}</Code>
    </>
  )
}
function Channels() {
  const { t } = useLanguage()
  const [value, set] = useState("email"),
    [size, resize] = useState<(typeof sizes)[number]>("default"),
    [invalid, flag] = useState(false),
    [disabled, disable] = useState(false)
  const [popper, position] = useState(false)
  const label = t("Canal", "Channel"),
    placeholder = t("Elige un canal", "Choose a channel")
  const options: Record<string, string> = {
    email: t("Correo", "Email"),
    app: t("Aplicación", "App"),
    post: t(
      "Carta certificada con confirmación de entrega en el domicilio indicado",
      "Registered letter with confirmation of delivery to the address provided"
    ),
  }
  const digital = t("Digital", "Digital")
  const simple = `<SelectItem value="email">${options.email}</SelectItem>
    <SelectItem value="app">${options.app}</SelectItem>`
  const snippet = (items: string) => `<>
<Label htmlFor="channel">${label}</Label>
<Select>
  <SelectTrigger id="channel">
    <SelectValue placeholder="${placeholder}" />
  </SelectTrigger>
  <SelectContent>
    ${items}
  </SelectContent>
</Select>
</>`
  return (
    <>
      <Preview
        intro={t(
          "Elige un canal de contacto. Explora alternativas sin perder el valor confirmado.",
          "Choose a contact channel. Explore alternatives while retaining the confirmed value."
        )}
      >
        <div className={specimens.overlaySample} data-overlay-specimen="select">
          <div className="max-w-60 min-w-0">
            <Field
              id="select-default"
              label={label}
              error={
                invalid &&
                t(
                  "Elige otro canal disponible.",
                  "Choose another available channel."
                )
              }
            >
              {(p) => (
                <Select value={value} onValueChange={set} disabled={disabled}>
                  <SelectTrigger {...p} size={size}>
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                  <SelectContent position={popper ? "popper" : "item-aligned"}>
                    <SelectGroup>
                      <SelectLabel>{digital}</SelectLabel>
                      <SelectItem value="email">{options.email}</SelectItem>
                      <SelectItem value="app">{options.app}</SelectItem>
                      <SelectItem value="sms" disabled>
                        SMS
                      </SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectItem value="post">{options.post}</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </Field>
          </div>
          <output className={specimens.overlayOutcome}>
            <span className={specimens.outcomeLabel}>{t("Confirmado", "Confirmed")}</span>{" "}
            <strong>{options[value] ?? placeholder}</strong>
          </output>
        </div>
        <Controls>
          <Pick
            id="channel-size"
            label="Size"
            value={size}
            options={sizes}
            set={resize}
          />
          <Toggle
            id="channel-invalid"
            label="Invalid"
            value={invalid}
            set={flag}
          />
          <Toggle
            id="channel-disabled"
            label="Disabled"
            value={disabled}
            set={disable}
          />
          <Toggle
            id="channel-position"
            label="popper"
            value={popper}
            set={position}
          />
          <Button variant="outline" onClick={() => set("")}>
            {t("Borrar selección", "Clear selection")}
          </Button>
        </Controls>
      </Preview>
      <Note
        title={t("Explorar antes de confirmar", "Explore before confirming")}
      >
        <p>
          {t(
            "Abre con Espacio y mueve el foco con las flechas. La marca identifica el valor confirmado mientras exploras. Escape cancela y devuelve el foco al trigger. Vuelve a abrir y pulsa Entrar para confirmar la opción larga.",
            "Open with Space and move focus with the arrows. The check marks the confirmed value as you explore. Escape cancels and returns focus to the trigger. Reopen and press Enter to confirm the long option."
          )}
        </p>
        <p>
          {t(
            "SelectTrigger contiene SelectValue y crece al ajustar el texto desde un mínimo de 36 px (default) o 32 px (sm). SelectContent alinea el elemento con el trigger por defecto (item-aligned). popper posiciona la lista respecto al trigger.",
            "SelectTrigger holds SelectValue and wraps from a minimum of 36 px (default) or 32 px (sm). SelectContent aligns the item with the trigger by default (item-aligned). popper positions the list relative to the trigger."
          )}
        </p>
        <p>
          {t(
            "El viewport y los botones de desplazamiento permiten recorrer listas largas. High Contrast refuerza el trigger habilitado a 2 px y añade 1 px al perímetro de la lista. Observa por separado la marca (--selection) y el anillo de foco (--ring).",
            "The viewport and scroll buttons support long lists. High Contrast reinforces the enabled trigger to 2 px and adds 1 px around the list. Compare the check mark (--selection) with the focus ring (--ring)."
          )}
        </p>
        <code>Foundations → usePortalAdaptiveBinding → SelectContent</code>
        <p>
          {t(
            "El portal recibe las preferencias efectivas aunque la lista salga del árbol DOM local.",
            "The portal receives effective preferences even when the list leaves the local DOM tree."
          )}
        </p>
        <p>
          {t(
            "En la ronda con NVDA, Escape conservó el valor y devolvió el foco. Al explorar, ambas opciones expusieron temporalmente aria-selected=false. El anuncio al volver fue inconcluyente y queda pendiente validar la navegación virtual en más contextos.",
            "In the NVDA round, Escape retained the value and restored focus. During exploration both options temporarily exposed aria-selected=false. The return announcement was inconclusive and virtual navigation needs further testing across contexts."
          )}{" "}
          <a className="underline" href="/research">
            {t("Investigación", "Research")}
          </a>
        </p>
      </Note>
      <Code title={t("Básico", "Basic")}>{snippet(simple)}</Code>
      <Code title={t("Grupos", "Groups")}>
        {snippet(`<SelectGroup>
      <SelectLabel>${digital}</SelectLabel>
      ${simple}
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="post">${options.post}</SelectItem>`)}
      </Code>
    </>
  )
}

function Profile() {
  const { t } = useLanguage()
  const [name, save] = useState("Ana"),
    [open, show] = useState(false)
  const trigger = t("Abrir diálogo", "Open dialog"),
    title = t("Editar perfil", "Edit profile"),
    description = t(
      "El nombre se guarda solo en este ejemplo.",
      "The name is saved only in this example."
    ),
    label = t("Nombre", "Name"),
    cancel = t("Cancelar", "Cancel"),
    confirm = t("Guardar", "Save"),
    close = t("Cerrar", "Close")
  return (
    <>
      <Preview
        intro={t(
          "Reserva el diálogo para una decisión o una edición que necesite atención antes de volver a la tarea.",
          "Use a dialog for a decision or edit that needs attention before returning to the task."
        )}
      >
        <div className={specimens.profileSample} data-overlay-specimen="dialog">
          <output>
            <span className={specimens.outcomeLabel}>{t("Nombre guardado", "Saved name")}</span>{" "}
            <strong>{name}</strong>
          </output>
          <Dialog open={open} onOpenChange={show}>
            <DialogTrigger asChild>
              <Button className="justify-self-start">{trigger}</Button>
            </DialogTrigger>
            <DialogContent
              className="max-h-[90dvh] overflow-y-auto [overflow-wrap:anywhere]"
              closeLabel={close}
            >
              <DialogHeader>
                <DialogTitle className="pe-8">{title}</DialogTitle>
                <DialogDescription>{description}</DialogDescription>
              </DialogHeader>
              <form
                className={stack}
                onSubmit={(e) => {
                  e.preventDefault()
                  save(String(new FormData(e.currentTarget).get("name")).trim())
                  show(false)
                }}
              >
                <Field id="dialog-name" label={label}>
                  {(p) => (
                    <Input
                      {...p}
                      required
                      pattern=".*\S.*"
                      name="name"
                      defaultValue={name}
                    />
                  )}
                </Field>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      {cancel}
                    </Button>
                  </DialogClose>
                  <Button type="submit">{confirm}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </Preview>
      <Note title={t("Ida y vuelta del foco", "Focus round trip")}>
        <p>
          {t(
            "Activa DialogTrigger. El foco entra en el campo de DialogContent. Recorre las acciones con Tab y Mayús + Tab. DialogClose o Escape descartan la edición y devuelven el foco al trigger. Decide el foco inicial según la tarea y prevé un destino lógico si desaparece el trigger.",
            "Activate DialogTrigger. Focus enters the field inside DialogContent. Cycle with Tab and Shift + Tab. DialogClose or Escape discards edits and returns focus to the trigger. Choose initial focus for the task and a logical return point if the trigger disappears."
          )}
        </p>
        <p>
          {t(
            "DialogOverlay atenúa el fondo. --popover y --popover-foreground separan el panel y su contenido. En oscuro con High Contrast, el panel añade un contorno de 2 px. Ambas capas reciben las preferencias y Reduced Motion suprime la animación. showCloseButton empieza activo en DialogContent e inactivo en DialogFooter. closeLabel nombra el cierre integrado.",
            "DialogOverlay dims the background. --popover and --popover-foreground define panel and content. In dark High Contrast the panel adds a 2 px outline. Both layers receive portal preferences and Reduced Motion removes animation. showCloseButton defaults to true in DialogContent and false in DialogFooter. closeLabel names the built-in close action."
          )}
        </p>
      </Note>
      <Code>{`function Profile() {
  const [name, save] = useState("Ana")
  const [open, show] = useState(false)
  return <>
    <output>{name}</output>
    <Dialog open={open} onOpenChange={show}>
      <DialogTrigger asChild><Button>${trigger}</Button></DialogTrigger>
      <DialogContent closeLabel="${close}" className="max-h-[90dvh] overflow-y-auto">
        <DialogTitle>${title}</DialogTitle>
        <DialogDescription>${description}</DialogDescription>
        <form onSubmit={e => {
          e.preventDefault()
          save(String(new FormData(e.currentTarget).get("name")))
          show(false)
        }}>
          <Label htmlFor="profile">${label}</Label>
          <Input id="profile" name="name" defaultValue={name} required />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">${cancel}</Button>
            </DialogClose>
            <Button type="submit">${confirm}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </>
}`}</Code>
    </>
  )
}
function Tools() {
  const { t } = useLanguage()
  const [version, change] = useState(0),
    [result, set] = useState<number>()
  const message =
    version % 2
      ? t("Tu solicitud sigue en revisión.", "Your request is under review.")
      : t("Estamos revisando tu solicitud.", "We are reviewing your request.")
  const names = [
    t("Copiar", "Copy"),
    t("Regenerar", "Regenerate"),
    t("Útil", "Useful"),
    t("No útil", "Not useful"),
  ]
  async function act(i: number) {
    if (i === 0) {
      try {
        await navigator.clipboard.writeText(message)
      } catch {
        set(-1)
        return
      }
    }
    if (i === 1) change((v) => v + 1)
    set(i)
  }
  return (
    <>
      <Preview
        intro={t(
          "Los tooltips complementan la información. No deben ser necesarios para completar una tarea.",
          "Tooltips complement information. They should not be required to complete a task."
        )}
      >
        <div className={specimens.messageSample} data-overlay-specimen="tooltip">
          <p aria-live="polite">{message}</p>
          <div className={specimens.messageActions}>
            <div className={row}>
              {(["top", "right", "bottom", "left"] as const).map((side, i) => {
                const Icon = [Copy, RotateCw, ThumbsUp, ThumbsDown][i]
                return (
                  <Tooltip key={side} delayDuration={i === 1 ? 500 : 0}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label={names[i]}
                        onClick={() => act(i)}
                      >
                        <Icon aria-hidden />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side={side}>{names[i]}</TooltipContent>
                  </Tooltip>
                )
              })}
            </div>
            <output>
              {result === -1
                ? t("No se pudo copiar.", "Copy failed.")
                : result === 0
                  ? t("Copiado", "Copied")
                  : result !== undefined && result > 1
                    ? t("Valoración local", "Local feedback") +
                      " · " +
                      names[result]
                    : null}
            </output>
          </div>
        </div>
      </Preview>
      <Note title="top · right · bottom · left">
        <p>
          {t(
            "Son posiciones preferentes según el espacio disponible. Prueba puntero y foco. TooltipProvider usa delayDuration=0. Regenerar solicita 500 ms al pasar el puntero. El portal conserva las preferencias, invierte --foreground (fondo) y --background (texto) y respeta Reduced Motion.",
            "Placement depends on available space. Try pointer and focus. TooltipProvider uses delayDuration=0. Regenerate requests 500 ms on hover. The portal inherits preferences, inverts --foreground (surface) and --background (text) and respects Reduced Motion."
          )}
        </p>
        <p>
          {t(
            "Comprueba que Escape lo cierra y que sigue visible al mover el puntero sobre él. Para Structured Clarity, deja «Máximo 500 caracteres» junto al campo. Ocultarlo en una ayuda exigiría descubrirla antes de escribir.",
            "Check that Escape dismisses it and moving the pointer onto it keeps it open. For Structured Clarity, keep “500 characters maximum” beside the field. Hiding it in a tooltip requires discovery before typing."
          )}
        </p>
      </Note>
      <Code>{`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button size="icon" aria-label="${names[0]}"
        onClick={() => navigator.clipboard.writeText("${message}")}>
        <Copy aria-hidden="true" />
      </Button>
    </TooltipTrigger>
    <TooltipContent side="top">${names[0]}</TooltipContent>
  </Tooltip>
</TooltipProvider>`}</Code>
    </>
  )
}
function Cards() {
  const { t } = useLanguage()
  const [size, resize] = useState<(typeof sizes)[number]>("default"),
    [description, describe] = useState(true),
    [footer, foot] = useState(true),
    [alerts, set] = useState(true)
  const title = t("Resumen semanal", "Weekly digest"),
    desc = t("Actividad del equipo", "Team activity"),
    content = t("3 tareas completadas de 5", "3 of 5 tasks completed")
  return (
    <>
      <p>
        {t(
          "Agrupa información relacionada en una superficie compartida.",
          "Groups related information on a shared surface."
        )}
      </p>
      <Card className="min-w-0 overflow-visible" size={size}>
        <CardHeader>
          <CardTitle>
            <h4>{title}</h4>
          </CardTitle>
          {description && <CardDescription>{desc}</CardDescription>}
          <CardAction>
            <Switch checked={alerts} onCheckedChange={set} aria-label={title} />
          </CardAction>
        </CardHeader>
        <CardContent>{content}</CardContent>
        {footer && (
          <CardFooter>
            {alerts
              ? t("Envío cada lunes", "Sent every Monday")
              : t("Envío en pausa", "Delivery paused")}
          </CardFooter>
        )}
      </Card>
      <Controls>
        <Pick
          id="card-size"
          label="Size"
          options={sizes}
          value={size}
          set={resize}
        />
        <Toggle
          id="card-description"
          label="CardDescription"
          value={description}
          set={describe}
        />
        <Toggle id="card-footer" label="CardFooter" value={footer} set={foot} />
      </Controls>
      <Note
        title={t(
          "Estructura antes que decoración",
          "Structure before decoration"
        )}
      >
        <p>
          {t(
            "Separar el título, el progreso y el envío en tres tarjetas fragmentaría una sola tarea. Card agrupa las tres partes. Solo el Switch es interactivo. CardTitle necesita un encabezado HTML si introduce una sección. Revisa el foco en los bordes por overflow-hidden.",
            "Splitting title, progress and delivery into three cards would fragment one task. Card groups them. Only Switch is interactive. Add an HTML heading inside CardTitle for a section. Check focus near overflow-hidden edges."
          )}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[false, true].flatMap((dark) =>
            ["standard", "high"].map((c) => (
              <div
                key={String(dark) + c}
                data-standard-light={!dark ? "" : undefined}
                data-adaptive-scheme={dark ? "dark" : undefined}
                data-contrast={c}
                className="border-y bg-background p-5 text-foreground"
              >
                <Card size="sm">
                  <CardHeader>
                    <CardTitle>
                      {dark ? t("Oscuro", "Dark") : t("Claro", "Light")} ·{" "}
                      {c === "high" ? "High Contrast" : "Standard"}
                    </CardTitle>
                    <CardDescription>{content}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            ))
          )}
        </div>
        <p>
          {t(
            "--card y --card-foreground definen superficie y texto. La descripción usa --muted-foreground. El anillo de 1 px usa foreground al 10 %. --card-spacing toma el paso 6 en default y 4 en sm (24 y 16 px con raíz de 16 px).",
            "--card and --card-foreground define surface and text. Descriptions use --muted-foreground. The 1 px ring uses foreground at 10%. --card-spacing uses step 6 for default and 4 for sm (24 and 16 px at a 16 px root)."
          )}
        </p>
      </Note>
      <Code>{`<Card>
  <CardHeader>
    <CardTitle><h4>${title}</h4></CardTitle>
    <CardDescription>${desc}</CardDescription>
    <CardAction><Switch aria-label="${title}" /></CardAction>
  </CardHeader>
  <CardContent>${content}</CardContent>
  <CardFooter>${t("Cada lunes", "Every Monday")}</CardFooter>
</Card>`}</Code>
    </>
  )
}
function Badges() {
  const { t } = useLanguage()
  const [variant, choose] = useState<(typeof variants)[number]>("default"),
    [label, edit] = useState<string>(),
    [icon, toggle] = useState(false),
    [paid, pay] = useState(false)
  const pending = t("Pago pendiente", "Pending payment")
  return (
    <>
      <Preview
        intro={t(
          "Identifica un estado, una categoría o un atributo con texto breve.",
          "Identifies a status, category or attribute with a short label."
        )}
      >
        <Badge className="max-w-full whitespace-normal" variant={variant}>
          {icon && <Clock aria-hidden />}
          {label?.trim() || pending}
        </Badge>
        <Controls>
          <Pick
            id="badge-variant"
            label="Variant"
            options={variants}
            value={variant}
            set={choose}
          />
          <Field id="badge-label" label="Label">
            {(p) => (
              <Input
                {...p}
                value={label ?? pending}
                onChange={(e) => edit(e.target.value)}
              />
            )}
          </Field>
          <Toggle
            id="badge-icon"
            label={t("Icono", "Icon")}
            value={icon}
            set={toggle}
          />
        </Controls>
      </Preview>
      <Note
        title={t(
          "Badge informa y Button actúa",
          "Badge informs and Button acts"
        )}
      >
        <div className={row}>
          <span role="status">
            <Badge variant="outline">
              {paid ? t("Pagado", "Paid") : pending}
            </Badge>
          </span>
          <Button onClick={() => pay(!paid)}>
            {paid
              ? t("Reiniciar ejemplo", "Reset example")
              : t("Completar pago", "Complete payment")}
          </Button>
        </div>
        <p>
          {t(
            "La simulación usa texto y una región de estado para anunciar el cambio. Badge genera un span sin anuncios automáticos. asChild conserva la semántica del elemento elegido.",
            "The simulation uses text and a status region to announce changes. Badge renders a span without automatic announcements. asChild preserves the chosen element’s semantics."
          )}
        </p>
        <div className={row} data-variants="">
          {variants.map((v) => (
            <Badge key={v} variant={v}>
              {v}
            </Badge>
          ))}
        </div>
        <p>
          {t(
            "Badge y Button comparten --destructive-surface y --destructive-foreground en destructive. Alterna esquema y contraste para comparar el mismo par en ambos componentes.",
            "Badge and Button share --destructive-surface and --destructive-foreground for destructive. Change scheme and contrast to compare the pair across both components."
          )}
        </p>
        <Badge asChild variant="outline">
          <a href="#formulario">{t("Ir al formulario", "Go to form")}</a>
        </Badge>
      </Note>
      <Code>{`<>
<Badge>${pending}</Badge>
<Badge><Clock aria-hidden="true" />${pending}</Badge>
<Badge asChild variant="link">
  <a href="#formulario">${t("Ir al formulario", "Go to form")}</a>
</Badge>
</>`}</Code>
    </>
  )
}
