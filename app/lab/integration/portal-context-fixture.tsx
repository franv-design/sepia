"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import styles from "./portal-context-fixture.module.css"

const strategies = {
  baseline: "Global (body)",
  scoped: "A · Contenedor por ámbito",
  explicit: "B · Propagación explícita",
}

type Strategy = keyof typeof strategies
type Roles = Partial<Record<
  "--popover" | "--popover-foreground" | "--overlay-border" |
  "--list-highlighted" | "--ring" | "--selection",
  string
>>

// Diagnostic colors only. The nested scope intentionally overrides just two roles.
const amber: Roles = {
  "--popover": "#fff2cc",
  "--popover-foreground": "#3e2400",
  "--overlay-border": "#9b4400",
  "--list-highlighted": "#f8d481",
  "--ring": "#843500",
  "--selection": "#703100",
}
const blue: Roles = {
  "--popover": "#e0f2ff",
  "--popover-foreground": "#112b54",
  "--overlay-border": "#005a9c",
  "--list-highlighted": "#a8d7f7",
  "--ring": "#144e95",
  "--selection": "#153e70",
}
const nested: Roles = {
  "--popover": "#f5e1ff",
  "--list-highlighted": "#dfb6f5",
}
const updated: Roles = {
  "--popover": "#dbffde",
  "--overlay-border": "#17693b",
  "--list-highlighted": "#a9e5b3",
}

type PortalOptions = { portalContainer?: HTMLElement; style?: CSSProperties }

function Scope({
  name, strategy, roles, inherited, clipped, children,
}: {
  name: string
  strategy: Strategy
  roles: Roles
  inherited?: Roles
  clipped?: boolean
  children: (portal: PortalOptions, effective: Roles) => ReactNode
}) {
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const [changed, setChanged] = useState(false)
  const local = { ...roles, ...(changed && updated) }
  const effective = { ...inherited, ...local }
  const portal = {
    portalContainer: strategy === "scoped" ? host ?? undefined : undefined,
    style: strategy === "explicit" ? effective as CSSProperties : undefined,
  }

  return (
    <div
      className={styles.scope}
      data-portal-scope={name}
      data-clipped={clipped}
      style={local as CSSProperties}
      onKeyDown={(event) => {
        if (event.key === "F8" && !event.repeat) {
          event.preventDefault()
          event.stopPropagation()
          setChanged((value) => !value)
        }
      }}
    >
      <div className={styles.sample}>{name}</div>
      {strategy === "scoped" && <div ref={setHost} data-portal-host={name} />}
      {(strategy !== "scoped" || host) && children(portal, effective)}
    </div>
  )
}

function Menu({ name, portal }: { name: string; portal: PortalOptions }) {
  return (
    <div className={styles.scroll} data-scroll-fixture={name}>
      <Select defaultValue="alpha">
        <SelectTrigger aria-label={name}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent {...portal} position="popper" align="start" className={styles.menu}>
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

export function PortalContextFixture() {
  const [strategy, setStrategy] = useState<Strategy>("baseline")
  const [clipped, setClipped] = useState(false)

  return (
    <section className={styles.fixture} aria-labelledby="portal-context-title">
      <h2 id="portal-context-title">006A.4 · Contexto de portales</h2>
      <p>Colores de diagnóstico. Pulsa F8 con foco en un ámbito o en su menú para alternar las asignaciones del propietario.</p>
      <div>
        <label htmlFor="portal-context-strategy">Estrategia</label>{" "}
        <select id="portal-context-strategy" value={strategy} onChange={(event) => setStrategy(event.target.value as Strategy)}>
          {Object.entries(strategies).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>
      <label>
        <input type="checkbox" checked={clipped} onChange={(event) => setClipped(event.target.checked)} />
        {" "}Recortar también el ámbito propietario
      </label>
      <div className={styles.scopes} key={strategy}>
        <Scope name="Ámbar" roles={amber} strategy={strategy} clipped={clipped}>
          {(portal, effective) => (
            <>
              <Menu name="Select ámbar" portal={portal} />
              <Scope name="Anidado" roles={nested} inherited={effective} strategy={strategy} clipped={clipped}>
                {(nestedPortal) => (
                  <>
                    <Menu name="Select anidado" portal={nestedPortal} />
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">Abrir diálogo de contexto</Button>
                      </DialogTrigger>
                      <DialogContent {...nestedPortal}>
                        <DialogTitle>Diálogo de contexto</DialogTitle>
                        <DialogDescription>El Select abre un segundo portal. F8 cambia el ámbito anidado.</DialogDescription>
                        <Menu name="Select en diálogo" portal={nestedPortal} />
                      </DialogContent>
                    </Dialog>
                  </>
                )}
              </Scope>
            </>
          )}
        </Scope>
        <Scope name="Azul" roles={blue} strategy={strategy} clipped={clipped}>
          {(portal) => <Menu name="Select azul" portal={portal} />}
        </Scope>
      </div>
    </section>
  )
}
