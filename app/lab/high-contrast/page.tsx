import type { Metadata } from "next"
import { HighContrastLab } from "./high-contrast-lab"

export const metadata: Metadata = {
  title: "High Contrast Lab | Adaptive Design System",
  description: "Comparación experimental de Standard Light y HC-B.",
}

export default function Page() {
  return <HighContrastLab />
}
