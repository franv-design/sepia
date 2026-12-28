import type { ReactNode } from "react"
import { useLanguage } from "./language"
import styles from "./token-mapping-specimen.module.css"

export function TokenMappingSpecimen({
  source,
  value,
  children,
}: {
  source: string
  value: string
  children: ReactNode
}) {
  const { t } = useLanguage()
  return (
    <div className={styles.mapping} data-token-mapping="">
      <ol className={styles.flow} role="list">
        <li className={styles.step}>
          <div className={styles.node} aria-live="polite">
            <span className={styles.label}>{t("Primitiva", "Primitive")}</span>
            <div className={styles.visual} aria-hidden="true">
              <span
                className={styles.swatch}
                data-token-primitive={source}
                style={{ backgroundColor: `var(--${source})` }}
              />
            </div>
            <div className={styles.value}>
              <code>--{source}</code>
              <span>{value}</span>
            </div>
          </div>
          <span className={styles.connector} aria-hidden="true" />
        </li>
        <li className={styles.step}>
          <div className={styles.node}>
            <span className={styles.label}>{t("Rol semántico", "Semantic role")}</span>
            <div className={styles.visual} aria-hidden="true">
              <span
                className={styles.swatch}
                data-token-role="primary"
                style={{ backgroundColor: "var(--primary)" }}
              />
            </div>
            <div className={styles.value}>
              <code>--primary</code>
              <span>{t("Fondo de acción principal", "Main action fill")}</span>
            </div>
          </div>
          <span className={styles.connector} aria-hidden="true" />
        </li>
        <li className={styles.step}>
          <div className={styles.node}>
            <span className={styles.label}>{t("Componente", "Component")}</span>
            <div className={styles.visual}>{children}</div>
            <div className={styles.value}>
              <code>.adaptive-button-default</code>
              <span>{t("Fondo en reposo", "Resting fill")}</span>
            </div>
          </div>
        </li>
      </ol>
      <p className={styles.forcedColors}>
        {t(
          "En colores forzados, la primitiva indica el mapping nominal; el rol efectivo y el botón pueden diferir.",
          "In forced colours, the primitive shows the nominal mapping; the effective role and button may differ."
        )}
      </p>
    </div>
  )
}
