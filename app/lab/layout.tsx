import { ThemeProvider } from "@/components/theme-provider"
import type { ReactNode } from "react"

export const metadata = {
  description:
    "Laboratorio del Adaptive Design System con shadcn/ui y Radix UI.",
  robots: { index: false },
}

export default function LabLayout({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>
}
