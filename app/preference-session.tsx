"use client"

import { publicPaths, type PublicPath } from "./site"
import { usePathname } from "next/navigation"
import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react"
import {
  LocalCompositionContext,
  PreferenceContext,
  resolvePreferences,
  lowCognitiveLoadPreset,
  standardPreset,
  useSystemReducedMotion,
  type RequestedPreferences,
} from "@/components/adaptive/preferences"

function useSessionState() {
  const [requested, setRequested] = useState<
    Pick<RequestedPreferences, "contrast" | "motion">
  >({})
  const [scheme, setScheme] = useState<"light" | "dark">("light")
  const [preset, setPreset] = useState(false)
  const systemReduced = useSystemReducedMotion()
  return {
    scheme,
    setScheme,
    requested,
    setRequested,
    preset,
    setPreset,
    systemReduced,
  }
}
const Session = createContext<ReturnType<typeof useSessionState> | null>(null)

export function isPublicPath(path: string): path is PublicPath {
  return publicPaths.some(route => route === path)
}
export function PreferenceSession({ children }: { children: ReactNode }) {
  const session = useSessionState()
  const path = usePathname()
  const dark = isPublicPath(path) && session.scheme === "dark"
  useLayoutEffect(() => {
    if (!dark) return
    const root = document.documentElement
    root.dataset.adaptiveScheme = "dark"
    return () => { delete root.dataset.adaptiveScheme }
  }, [dark])
  if (!isPublicPath(path)) return children
  const value = resolvePreferences(
    session.requested,
    session.preset ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion: session.systemReduced }
  )
  return (
    <Session.Provider value={session}>
      <LocalCompositionContext.Provider value={{ scheme: session.scheme }}>
        <PreferenceContext.Provider value={value}>
          {children}
        </PreferenceContext.Provider>
      </LocalCompositionContext.Provider>
    </Session.Provider>
  )
}

export function usePreferenceSession() {
  const session = useContext(Session)
  if (!session) throw new Error("Missing PreferenceSession")
  return session
}
