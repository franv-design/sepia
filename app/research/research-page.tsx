"use client"
import { Research } from "../explore-research"
import { useAdaptiveBinding } from "@/components/adaptive/preferences"
import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
export default function ResearchPage() {
  const binding = useAdaptiveBinding()
  const touch = useButtonTouchFeedback()
  return (
    <main
      id="main"
      tabIndex={-1}
      {...binding}
      {...touch}
      className="edition py-8 lg:py-12"
    >
      <Research />
    </main>
  )
}
