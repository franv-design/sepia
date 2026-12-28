"use client"
import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"

import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

type Language = "es" | "en"
const key = "sepia.language"
const LanguageContext = createContext<{
  language: Language
  choose: (value: Language) => void
} | null>(null)

function subscribe(update: () => void) {
  window.addEventListener("storage", update)
  return () => window.removeEventListener("storage", update)
}
function savedLanguage() {
  try {
    const saved = localStorage.getItem(key)
    if (saved === "es" || saved === "en") return saved
  } catch {
    /* Storage can be blocked. */
  }
  return undefined
}
export function LanguageProvider({
  path,
  children,
}: {
  path: string
  children: ReactNode
}) {
  const [fallback] = useState<Language>(path === "/" ? "en" : "es")
  const [choice, setLanguage] = useState<Language>()
  const saved = useSyncExternalStore(subscribe, savedLanguage, () => undefined)
  const language = choice ?? saved ?? fallback
  function choose(value: Language) {
    setLanguage(value)
    try {
      localStorage.setItem(key, value)
    } catch {
      /* The current visit still works. */
    }
  }
  return (
    <LanguageContext.Provider value={{ language, choose }}>
      {children}
    </LanguageContext.Provider>
  )
}
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("Missing LanguageProvider")
  return {
    ...context,
    t: (es: string, en: string) => (context.language === "es" ? es : en),
  }
}
export function LanguageSelector() {
  const { language, choose, t } = useLanguage()
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="site-language">{t("Idioma", "Language")}</Label>
      <Select
        value={language}
        onValueChange={(value) => {
          if (value === "es" || value === "en") choose(value)
        }}
      >
        <SelectTrigger id="site-language">
          <SelectValue>{t("Español", "English")}</SelectValue>
        </SelectTrigger>
        <SelectContent position="popper" align="end" collisionPadding={8}>
          <SelectItem lang="es" value="es">
            Español
          </SelectItem>
          <SelectItem lang="en" value="en">
            English
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
