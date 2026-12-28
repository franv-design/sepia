import { CheckIcon } from "lucide-react"
import { useLanguage } from "./language"
import data from "./color-inventory.json"
import styles from "./selection-geometry-specimen.module.css"

export function SelectionGeometrySpecimen() {
  const { t } = useLanguage()
  const geometry = data.geometry
  const examples = [
    { kind: "box", title: t("Caja visible", "Visible box"), values: [["Checkbox", "20 × 20 px"]] },
    { kind: "target", title: t("Área interactiva", "Hit area"), values: [["::after inset", "−6 px"]] },
    { kind: "focus", title: t("Foco", "Focus"), values: [
      ["--focus-width", geometry["focus-width"]],
      ["--focus-offset", geometry["focus-offset"]],
    ] },
    { kind: "press", title: t("Capa al pulsar", "Press layer"), values: [
      ["--selection-layer-extent", geometry["selection-layer-extent"]],
    ] },
  ] as const

  return (
    <figure className={styles.figure} data-selection-geometry="">
      <ul className={styles.examples}>
        {examples.map(({ kind, title, values }) => (
          <li key={kind} className={styles.example}>
            <div className={styles.plate} aria-hidden="true">
              <span className={styles.box} data-geometry-kind={kind}>
                <CheckIcon />
                {kind === "target" && <span className={styles.target} />}
              </span>
            </div>
            <strong>{title}</strong>
            <dl className={styles.values}>
              {values.map(([token, value]) => (
                <div key={token}>
                  <dt><code>{token}</code></dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <figcaption className={styles.caption}>
        {t(
          "Modelo ampliado 3:1 de Checkbox seleccionado (1 rem = 16 px; borde base de 1 px). Cada muestra aísla una geometría. El trazo discontinuo indica la extensión del pseudoelemento interactivo, no una capa de estado.",
          "3:1 enlargement of a selected Checkbox (1 rem = 16 px; 1 px base border). Each specimen isolates one geometry. The dashed line marks the interactive pseudo-element extension, not a state layer."
        )}
      </figcaption>
    </figure>
  )
}
