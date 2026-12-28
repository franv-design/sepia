"use client"

import { useContext, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { PreferenceContext } from "@/components/adaptive/preferences"
import { useLanguage } from "@/app/language"
import { Play, Pause } from "lucide-react"
import hero from "./hero.module.css"

const forcedQuery = "(forced-colors: active)"
const reducedQuery = "(prefers-reduced-motion: reduce)"
const linear = { hold: 0, transition: 1, easing: "linear" } as const
const playback = { hold: 2, transition: 4, easing: "smooth" } as const
const initialTime = 12 // Disruptive, the approved hero composition.

type Motion = typeof import("../lab/sepia/motion-engine")
type Loaded = { engine: Motion; frames: ReturnType<Motion["makeFrames"]> }

function subscribeForced(change: () => void) {
  const query = window.matchMedia(forcedQuery)
  query.addEventListener("change", change)
  return () => query.removeEventListener("change", change)
}

function subscribeVisibility(change: () => void) {
  document.addEventListener("visibilitychange", change)
  return () => document.removeEventListener("visibilitychange", change)
}

export function PatternPicker() {
  const { t } = useLanguage()
  const preferences = useContext(PreferenceContext)
  const forcedColors = useSyncExternalStore(
    subscribeForced, () => window.matchMedia(forcedQuery).matches, () => false
  )
  const pageVisible = useSyncExternalStore(
    subscribeVisibility, () => !document.hidden, () => false
  )
  const [failed, setFailed] = useState(false)
  const canAnimate = preferences?.motion !== "reduce" && !forcedColors && !failed
  const [previousPolicy, setPreviousPolicy] = useState(canAnimate)
  const [playing, setPlaying] = useState(canAnimate)
  const [live, setLive] = useState(false)
  const [inView, setInView] = useState(false)
  const artwork = useRef<Promise<Loaded> | undefined>(undefined)
  const time = useRef(initialTime)
  const art = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  // A new visit plays automatically; a preference change stops the loop.
  // Removing the restriction never restarts it without an explicit action.
  if (previousPolicy !== canAnimate) {
    setPreviousPolicy(canAnimate)
    setPlaying(false)
    setLive(false)
  }

  useEffect(() => {
    const surface = art.current
    if (!surface) return
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setInView(true))
      return () => cancelAnimationFrame(raf)
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(surface)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !canAnimate || !inView || !pageVisible) return
    // Also guard before the client preference stores settle during hydration.
    if (window.matchMedia(reducedQuery).matches || window.matchMedia(forcedQuery).matches) return
    let cancelled = false
    let raf = 0

    function fail() {
      if (!cancelled) {
        setFailed(true)
        setLive(false)
        setPlaying(false)
      }
    }

    if (!artwork.current) {
      artwork.current = import("../lab/sepia/motion-engine")
        .then(engine => ({ engine, frames: engine.makeFrames(engine.originalPatterns) }))
    }
    artwork.current.then(({ engine, frames }) => {
      if (cancelled || !canvas.current) return
      const surface = canvas.current
      const cycle = engine.duration(playback)
      let previous: number | undefined
      let lastPaint = -Infinity
      let elapsed = time.current
      let lastPosition = -1

      function draw() {
        const { segment, fraction } = engine.timeline(elapsed, playback)
        const position = segment + fraction
        if (position !== lastPosition) {
          engine.drawFrame(surface, frames, position, linear, null)
          lastPosition = position
        }
        time.current = elapsed
      }

      draw()
      setLive(true)

      function tick(now: number) {
        if (cancelled) return
        if (previous !== undefined) elapsed = (elapsed + Math.min((now - previous) / 1000, 0.1)) % cycle
        previous = now
        if (now - lastPaint >= 30) {
          try { draw() } catch { fail(); return }
          lastPaint = now
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }).catch(fail)

    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [playing, canAnimate, inView, pageVisible])

  function toggle() {
    if (playing) {
      setPlaying(false)
    } else {
      if (!live) time.current = initialTime
      setPlaying(true)
    }
  }

  return (
    <>
      <div ref={art} className={hero.art} data-live={live && canAnimate} aria-hidden="true">
        <div data-pattern="Disruptive" data-active="true" />
        <canvas ref={canvas} width={1440} height={810} className={hero.motionCanvas} />
      </div>
      {canAnimate && (
        <div className={hero.motionControls}>
          <Button type="button" variant="ghost" className="min-h-10 px-3" onClick={toggle}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? t("Pausar animación", "Pause animation") : t("Reanudar animación", "Resume animation")}
          </Button>
        </div>
      )}
    </>
  )
}
