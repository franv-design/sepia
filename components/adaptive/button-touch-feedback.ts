"use client"

import { useEffect, useRef, type PointerEvent } from "react"

type Press = {
  button: HTMLElement
  pointerId: number
  x: number
  y: number
  observer: MutationObserver
}

const disabled = ':disabled, [aria-disabled="true"], [data-disabled]'

function clear(press: Press | null) {
  press?.observer.disconnect()
  press?.button.removeAttribute("data-touch-active")
}

/** Complements native :active on touch. Activation remains a native click. */
export function useButtonTouchFeedback() {
  const current = useRef<Press | null>(null)

  function reset() {
    clear(current.current)
    current.current = null
  }

  useEffect(() => {
    window.addEventListener("blur", reset)
    return () => {
      window.removeEventListener("blur", reset)
      reset()
    }
  }, [])

  function finish(event: PointerEvent<HTMLElement>) {
    if (event.pointerId === current.current?.pointerId) reset()
  }

  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.defaultPrevented || event.pointerType !== "touch" || !event.isPrimary) return
      const button = event.target instanceof Element && event.target.closest<HTMLElement>(".adaptive-button")
      if (!button || button.matches(disabled) || button.hasAttribute("data-touch-active")) return
      reset()
      const observer = new MutationObserver(() => {
        if (button.matches(disabled)) reset()
      })
      observer.observe(button, { attributes: true, attributeFilter: ["disabled", "aria-disabled", "data-disabled"] })
      current.current = { button, pointerId: event.pointerId, x: event.clientX, y: event.clientY, observer }
      button.setAttribute("data-touch-active", "")
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const press = current.current
      if (press?.pointerId !== event.pointerId) return
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 8) reset()
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
  }
}
