import styles from "./semantic-specimen.module.css"

// Decorative silhouettes of the Standard Light consumers of Sand/500.
// Their meaning is provided by the surrounding HTML text, not the shapes.
export function SemanticSpecimen({ kind }: { kind: "input" | "overlay" }) {
  if (kind === "input") {
    return <span aria-hidden="true" data-semantic-specimen={kind} className={styles.field} />
  }

  return (
    <span aria-hidden="true" data-semantic-specimen={kind} className={styles.menu}>
      <span />
      <span />
      <span />
    </span>
  )
}
