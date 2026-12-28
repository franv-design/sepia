import { HistoricalReference } from "../historical/reference"
import localFont from "next/font/local"
import { SelectionLab } from "./selection-lab"

const atkinson = localFont({
  src: "../../fonts/atkinson-hyperlegible-next.ttf",
  variable: "--font-selection-candidate",
  weight: "200 800",
  display: "swap",
})

export const metadata = { title: "Selection Lab | Adaptive Design System" }

export default function SelectionLabPage() {
  return <HistoricalReference><SelectionLab fontVariable={atkinson.variable} /></HistoricalReference>
}
