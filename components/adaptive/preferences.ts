"use client"

import { createContext, useContext, useSyncExternalStore } from "react"

type VisualPreference = "standard" | "diagnostic"

export type EffectivePreferences = {
  contrast: VisualPreference | "high" | "hc-b"
  legibility: VisualPreference | "enhanced"
  // Presentation is resolved for local consumers such as chat composition.
  presentation: "standard" | "explicit"
  motion: "standard" | "reduce"
}

// Density, content and interaction are reserved research dimensions with no consumers.
export type RequestedPreferences = Partial<EffectivePreferences>
export type PresetConfiguration = Readonly<RequestedPreferences>
type SystemSignals = { reducedMotion: boolean }

export const standardPreset: PresetConfiguration = {}
export const lowCognitiveLoadPreset: PresetConfiguration = {
  legibility: "enhanced",
  presentation: "explicit",
}
export const diagnosticPreset: PresetConfiguration = {
  contrast: "diagnostic",
  legibility: "diagnostic",
  motion: "reduce",
}

const defaults: EffectivePreferences = {
  contrast: "standard",
  legibility: "standard",
  presentation: "standard",
  motion: "standard",
}

export function resolvePreferences(
  requested: RequestedPreferences,
  preset: PresetConfiguration,
  system: SystemSignals,
): EffectivePreferences {
  const motion = requested.motion ?? preset.motion ?? defaults.motion
  return {
    contrast: requested.contrast ?? preset.contrast ?? defaults.contrast,
    legibility: requested.legibility ?? preset.legibility ?? defaults.legibility,
    presentation: requested.presentation ?? preset.presentation ?? defaults.presentation,
    motion: system.reducedMotion ? "reduce" : motion,
  }
}

const motionQuery = "(prefers-reduced-motion: reduce)"
function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

export function useSystemReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  )
}

export const PreferenceContext = createContext<EffectivePreferences | null>(null)

export type CompositionContext = {
  scheme?: "light" | "dark"
  direction?: "ltr" | "rtl"
  geometry?: "expanded"
}

export const LocalCompositionContext = createContext<CompositionContext>({})

export function usePortalAdaptiveBinding() {
  const preferences = useContext(PreferenceContext)
  const { direction, geometry, scheme } = useContext(LocalCompositionContext)

  if (!preferences && !direction && !geometry && !scheme) return undefined
  return {
    "data-contrast": preferences?.contrast,
    "data-legibility": preferences?.legibility,
    "data-motion": preferences?.motion,
    "data-diagnostic-geometry": geometry,
    "data-standard-light": scheme === "light" ? "" : undefined,
    "data-adaptive-scheme": scheme === "dark" ? "dark" : undefined,
    dir: direction,
  }
}

export function useAdaptiveBinding() {
  return usePortalAdaptiveBinding() ?? {
    "data-contrast": defaults.contrast,
    "data-legibility": defaults.legibility,
    "data-motion": defaults.motion,
    "data-diagnostic-geometry": undefined,
    "data-standard-light": undefined,
    "data-adaptive-scheme": undefined,
    dir: undefined,
  }
}
