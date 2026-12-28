"use client"
import { usePathname } from "next/navigation"
import { pageCopy, site, type PublicPath } from "./site"
import Link from "next/link"
import { useEffect, type ReactNode } from "react"
import { useAdaptiveBinding } from "@/components/adaptive/preferences"
import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
import { LanguageProvider, LanguageSelector, useLanguage } from "./language"
import { isPublicPath } from "./preference-session"
import { PublicPreferences } from "./public-preferences"

import "./editorial.css"

function Header({ path }: { path: string }) {
  const { t } = useLanguage()
  const binding = useAdaptiveBinding()
  const touch = useButtonTouchFeedback()
  const links = [
    ["/research", t("Investigación", "Research")],
    ["/doc", t("Sistema", "Design System")],
    ["/demo", "Demo"],
  ]
  return (
    <header
      {...binding}
      {...touch}
      className="shrink-0 border-b bg-background text-foreground"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:m-4 focus:inline-block"
      >
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <div className="edition masthead">
        <Link
          href="/"
          aria-current={path === "/" ? "page" : undefined}
          className="wordmark"
          translate="no"
        >
          sepia
        </Link>
        <nav aria-label={t("Principal", "Main")} className="site-links">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <PublicPreferences />
      </div>
    </header>
  )
}
function Footer({ path }: { path: string }) {
  const { t } = useLanguage()
  const binding = useAdaptiveBinding()
  return (
    <footer
      {...binding}
      className="shrink-0 border-t bg-background text-foreground"
    >
      <div className="edition colophon">
        <p className="byline">
          <span className="wordmark" translate="no">
            sepia
          </span>{" "}
          <a href={site.portfolio}>{site.author}</a>
        </p>
        <nav aria-label={t("Proyecto", "Project")} className="site-links">
          {[
            ["about", t("Acerca de", "About")],
            ["accessibility", t("Accesibilidad", "Accessibility")],
            ["feedback", t("Comentarios", "Feedback")],
          ].map(([id, label]) =>
            path === "/" ? (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ) : (
              <Link key={id} href={"/#" + id}>
                {label}
              </Link>
            )
          )}
        </nav>
        <LanguageSelector />
      </div>
    </footer>
  )
}
function PageLanguage({ path }: { path: PublicPath }) {
  const { language } = useLanguage()
  useEffect(() => {
    const { title, description } = pageCopy(path, language)
    document.documentElement.lang = language
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
    return () => {
      document.documentElement.lang = "es"
    }
  }, [language, path])
  return null
}
export function PublicShell({ children }: { children: ReactNode }) {
  const path = usePathname()
  const binding = useAdaptiveBinding()
  if (!isPublicPath(path)) return children
  return (
    <LanguageProvider path={path}>
      <PageLanguage path={path} />
      <div
        id="top"
        {...binding}
        className={
          "flex min-h-dvh flex-col bg-background [overflow-wrap:anywhere] text-foreground [&_:is(a,button,input,select)]:scroll-my-3 [&_a:not([data-slot]):focus-visible]:outline-2 [&_a:not([data-slot]):focus-visible]:outline-offset-4 [&_a:not([data-slot]):focus-visible]:outline-ring " +
          (path === "/demo" ? "h-dvh" : "")
        }
      >
        <Header path={path} />
        {children}
        <Footer path={path} />
      </div>
    </LanguageProvider>
  )
}
