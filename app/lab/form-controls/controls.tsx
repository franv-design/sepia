import historical from "../historical/reference.module.css"
import { Input } from "../historical/input"
import { Textarea } from "../historical/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../historical/select"
import styles from "./form-controls.module.css"

export type Kind = "Input" | "Textarea" | "Select"
export type Model = "maia" | "candidate"

const options = [
  ["email", "Correo electrónico"],
  ["phone", "Teléfono (no disponible)"],
  [
    "post",
    "Correo postal con instrucciones de entrega para direcciones internacionales",
  ],
  ["sms", "Mensaje de texto"],
  ["desk", "Recogida en oficina"],
  ["video", "Videollamada"],
  ["chat", "Chat"],
  ["other", "Otro canal"],
]

export function Control({
  kind,
  model,
  fontVariable,
  value,
  disabled,
  readOnly,
  required,
  name,
  onValueChange,
  type = "text",
  autoComplete,
  minLength,
  id,
  ...aria
}: {
  kind: Kind
  model: Model
  fontVariable: string
  id: string
  value?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  name?: string
  type?: "text" | "email" | "password"
  autoComplete?: string
  minLength?: number
  onValueChange?: (value: string) => void
  "aria-describedby"?: string
  "aria-invalid"?: true
}) {
  const candidate = model === "candidate"
  const props = {
    id,
    ...aria,
    "data-form-control": "",
    className: candidate ? styles.control : undefined,
  }
  if (kind === "Select") {
    return (
      <Select
        name={name}
        defaultValue={value}
        required={required}
        disabled={disabled}
        onValueChange={onValueChange}
      >
        <SelectTrigger {...props}>
          <SelectValue placeholder="Elige un canal" />
        </SelectTrigger>
        <SelectContent
          aria-label="Canales disponibles"
          position={candidate ? "popper" : undefined}
          align={candidate ? "start" : undefined}
          className={
            candidate
              ? [styles.menu, styles.tokens, fontVariable].join(" ")
              : historical.maia
          }
        >
          {options.map(([key, label]) => (
            <SelectItem
              key={key}
              value={key}
              disabled={key === "phone"}
              className={candidate ? styles.item : undefined}
            >
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }
  const native = {
    ...props,
    name,
    disabled,
    readOnly,
    required,
    defaultValue: value,
    minLength,
    autoComplete,
  }
  return kind === "Textarea" ? (
    <Textarea {...native} placeholder="Escribe una nota" />
  ) : (
    <Input
      {...native}
      type={type}
      placeholder={type === "email" ? "nombre@ejemplo.com" : "Escribe un valor"}
    />
  )
}
