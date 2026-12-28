import { HistoricalReference } from "../historical/reference"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { ButtonLab } from "./button-lab"

const atkinson = localFont({
  src: "../../fonts/atkinson-hyperlegible-next.ttf",
  variable: "--font-button-candidate",
  weight: "200 800",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Button Interaction Lab | Adaptive Design System",
  description: "Comparación experimental de los estados de Button.",
}

export default function ButtonLabPage() {
  return <HistoricalReference><ButtonLab fontVariable={atkinson.variable} /></HistoricalReference>
}
