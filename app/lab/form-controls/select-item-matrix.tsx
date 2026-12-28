"use client"

import { useId, useRef, useState } from "react"
import { CheckIcon } from "lucide-react"
import { Button } from "../historical/button"
import { Control } from "./controls"
import { contrast } from "./measure"
import styles from "./form-controls.module.css"

const states = ["Default", "Highlighted", "Active", "Focus-visible",
  "Highlighted + Focus-visible", "Active + Focus-visible"]
const examples = [
  ...states.map((state) => ({ state, selected: false })),
  ...states.map((state) => ({ state, selected: true })),
  { state: "Disabled", selected: false },
  { state: "Disabled", selected: true },
]
const surfaces = ["Background", "Blanco", "Muted", "Sand/50", "Sand/100", "Sand/200"]

export function SelectItemMatrix({ fontVariable }: { fontVariable: string }) {
  const id = useId()
  const [surface, setSurface] = useState(surfaces[0])
  const [readings, setReadings] = useState<string[][]>([])
  const list = useRef<HTMLUListElement>(null)

  function measure() {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!context) return
    setReadings(Array.from(list.current?.querySelectorAll("[data-item-preview]") ?? [], (item) => {
      const css = getComputedStyle(item)
      const host = getComputedStyle(item.parentElement!).backgroundColor
      const check = item.querySelector("svg")
      return [
        `Texto ${contrast(context, css.color, host, css.backgroundColor)}`,
        check ? `Check ${contrast(context, getComputedStyle(check).color, host, css.backgroundColor)}` : "",
        css.outlineStyle === "solid"
          ? `Foco ${contrast(context, css.outlineColor, host, css.backgroundColor)} interior / ${contrast(context, css.outlineColor, host)} exterior`
          : "",
      ].filter(Boolean)
    }))
  }

  return (
    <section aria-labelledby={id + "-heading"} className={styles.tokens + " " + fontVariable}>
      <h2 id={id + "-heading"}>Matriz de SelectItem · Neutral Subtle</h2>
      <div className={styles.settings}>
        <div>
          <label htmlFor={id + "-surface"}>Superficie de opciones simulada</label>
          <select id={id + "-surface"} value={surface} onChange={(event) => {
            setSurface(event.target.value)
            setReadings([])
          }}>
            {surfaces.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <ul className={styles.itemMatrix} ref={list}>
        {examples.map(({ state, selected }, index) => {
          const label = selected ? ["Selected", state === "Default" ? "" : state].filter(Boolean).join(" + ") : state
          return (
            <li key={label}>
              <p>{label}</p>
              <div className={styles.panel + " " + styles.itemSurface} data-host={surface}>
                <div
                  className={styles.item + " " + styles.itemPreview}
                  data-item-preview
                  data-highlighted={state.includes("Highlighted") ? "" : undefined}
                  data-preview-active={state.includes("Active") ? "" : undefined}
                  data-preview-focus={state.includes("Focus-visible") ? "" : undefined}
                  data-disabled={state === "Disabled" ? "" : undefined}
                >
                  Correo electrónico
                  {selected && <CheckIcon aria-hidden="true" />}
                </div>
              </div>
              {readings[index] && <p>{readings[index].join(" · ")}</p>}
            </li>
          )
        })}
      </ul>
      <div className={styles.choice}>
        <Button type="button" variant="outline" onClick={measure}>Medir contraste de SelectItem</Button>
        <Button type="button" variant="outline" onClick={() => {
          setSurface(surfaces[0])
          setReadings([])
        }}>Restablecer matriz</Button>
      </div>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor={id + "-enabled"}>Opción seleccionada</label>
          <Control kind="Select" model="candidate" id={id + "-enabled"} value="email" fontVariable={fontVariable} />
        </div>
        <div className={styles.field}>
          <label htmlFor={id + "-disabled"}>Opción inicial seleccionada y deshabilitada</label>
          <Control kind="Select" model="candidate" id={id + "-disabled"} value="phone" fontVariable={fontVariable} />
        </div>
      </div>
    </section>
  )
}
