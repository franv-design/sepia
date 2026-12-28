import { HistoricalReference } from "../historical/reference"
import localFont from "next/font/local"
import { FormControlsLab } from "./form-controls-lab"

const atkinson = localFont({
  src: "../../fonts/atkinson-hyperlegible-next.ttf",
  variable: "--font-form-candidate",
  weight: "200 800",
  display: "swap",
})

export const metadata = { title: "Form Controls Lab | Adaptive Design System" }

export default function FormControlsPage() {
  return <HistoricalReference><FormControlsLab fontVariable={atkinson.variable} /></HistoricalReference>
}
