import type { Metadata } from "next"
import { IntegrationLab } from "./integration-lab"

export const metadata: Metadata = {
  title: "Integration Lab | Adaptive Design System",
}

export default function IntegrationPage() {
  return <IntegrationLab />
}
