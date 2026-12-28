import { useLanguage } from "./language"
import styles from "./high-contrast-directions.module.css"

export function HighContrastDirections({ research = false }: { research?: boolean }) {
  const { t } = useLanguage()
  const directions = [
    {
      id: "HC-A",
      name: "Chromatic",
      description: t("Foco azul y borde fino", "Blue focus and thin field border"),
    },
    {
      id: "HC-B",
      name: "Structural Enhancement",
      description: t("Foco azul y borde reforzados · Elegida", "Reinforced blue focus and field border · Chosen"),
    },
    {
      id: "HC-C",
      name: "Maximum Clarity",
      description: t("Foco negro y borde reforzados", "Reinforced black focus and field border"),
    },
  ] as const

  return (
    <ul className={styles.directions} data-hc-directions="">
      {directions.map(({ id, name, description }) => (
        <li key={id} className={styles.direction}>
          <div
            className={styles.specimen}
            data-direction={id}
            aria-hidden="true"
          >
            <span className={styles.field + " rounded-4xl"}>
              {t("Nombre", "Name")}
            </span>
          </div>
          <strong>{research ? id + " · " : ""}{name}</strong>
          <span>{description}</span>
        </li>
      ))}
    </ul>
  )
}
