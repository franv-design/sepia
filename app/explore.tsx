import journal from "./research/journal.module.css"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useLanguage } from "./language"
import { useRouter } from "next/navigation"
import { foundationLinks } from "./explore-foundations"
export { Foundations } from "./explore-foundations"

function useFragment() {
  return useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => ""
  )
}

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update)
  return () => window.removeEventListener("hashchange", update)
}
export function ExploreNav({
  components,
}: {
  components: readonly (readonly string[])[]
}) {
  const { t, language } = useLanguage()
  const [open, setOpen] = useState(false)
  const router = useRouter()
  useEffect(() => {
    function migrate() {
      if (/^#research(?:-|$)/.test(location.hash))
        router.replace("/research" + location.search + location.hash)
    }
    migrate()
    window.addEventListener("hashchange", migrate)
    return () => window.removeEventListener("hashchange", migrate)
  }, [router])
  const currentLink = useRef<HTMLAnchorElement>(null)
  const hash = useFragment()
  const [visible, setVisible] = useState("")
  useEffect(() => {
    // Only the sticky index follows scrolling. Changing the height of the
    // in-flow mobile index while reading would move the anchor itself.
    const desktop = window.matchMedia("(min-width: 64rem)")
    const sections = document.querySelectorAll<HTMLElement>(
      "#playground-start, #foundations, #foundations > section, #components, #components ~ section[id], #tokens, #color-primitives, #color-roles"
    )
    function reset() {
      setVisible("")
    }
    function track() {
      if (!desktop.matches || document.activeElement?.closest("main nav"))
        return
      let current = ""
      for (const section of sections) {
        if (
          section.getBoundingClientRect().top >
          Math.min(96, window.innerHeight / 4)
        )
          break
        current = section.id
      }
      setVisible(current || "playground-start")
    }
    desktop.addEventListener("change", reset)
    window.addEventListener("hashchange", reset)
    window.addEventListener("scroll", track, { passive: true })
    return () => {
      desktop.removeEventListener("change", reset)
      window.removeEventListener("hashchange", reset)
      window.removeEventListener("scroll", track)
    }
  }, [])
  const fragment = visible || hash

  const areas = [
    ["foundations", t("Fundamentos", "Foundations"), foundationLinks(t)],
    [
      "tokens",
      t("Tokens de diseño", "Design Tokens"),
      [
        ["color-primitives", t("Primitivas de color", "Color Primitives")],
        ["color-roles", t("Roles semánticos", "Semantic Roles")],
      ],
    ],
    ["components", t("Componentes", "Components"), components],
    ["formulario", t("Composición interactiva", "Interactive Composition"), []],
  ] as const
  const target =
    fragment === "form-note"
      ? "formulario"
      : fragment === "input-invalid"
        ? "input"
        : fragment
  const active =
    areas.find(
      ([id, , children]) =>
        id === target || children.some(([key]) => key === target)
    )?.[0] ?? "playground-start"
  useEffect(() => {
    const item = currentLink.current
    const list = item?.closest("nav")
    if (!item || !list || list.scrollHeight <= list.clientHeight) return
    const bounds = list.getBoundingClientRect()
    const row = item.getBoundingClientRect()
    if (row.top < bounds.top || row.bottom > bounds.bottom) {
      list.scrollTop += row.top - bounds.top - list.clientHeight / 2
    }
  }, [target, language])
  return (
    <nav
      aria-label={t("En Sistema", "In Design System")}
      className={journal.index}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="system-index"
        onClick={() => setOpen(!open)}
      >
        {t("Índice del sistema", "System contents")}
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>
      <ul id="system-index">
        {areas.map(([id, label, children]) => {
          const expanded = active === id
          return (
            <li key={id}>
              <a
                onClick={() => setVisible(id)}
                href={"#" + id}
                aria-current={
                  expanded && (id !== "components" || target === id)
                    ? "location"
                    : undefined
                }
                className="block py-1 font-medium underline-offset-4 hover:underline aria-current:underline"
              >
                {label}
              </a>
              {expanded && children.length > 0 && (
                <ul className="mt-1 grid pl-3 text-sm">
                  {children.map(([key, name]) => (
                    <li key={key}>
                      <a
                        onClick={() => setVisible(key)}
                        href={"#" + key}
                        ref={key === target ? currentLink : undefined}
                        data-current={key === target || undefined}
                        aria-current={
                          id === "components" && key === target
                            ? "location"
                            : undefined
                        }
                        className="block py-1 underline-offset-4 hover:underline data-current:!border-l-current data-current:font-bold data-current:text-[var(--link-foreground)]"
                      >
                        {name}
                        {key === target && id !== "components" && (
                          <span className="sr-only">
                            {t(" (actual)", " (current)")}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
