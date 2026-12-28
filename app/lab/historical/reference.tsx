import type { ReactNode } from "react"
import styles from "./reference.module.css"

export function HistoricalReference({ children }: { children: ReactNode }) {
  return <div className={styles.maia}>{children}</div>
}
