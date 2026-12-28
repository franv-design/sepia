import type { Metadata } from "next"

const repository = "https://github.com/franv-design/sepia"
export const site = {
  name: "Sepia",
  author: "Fran Valero",
  url: "https://sepia-design-system.vercel.app",
  indexing: true,
  repository,
  issues: repository + "/issues",
  discussions: repository + "/discussions",
  portfolio: "https://franvalero.com",
  linkedin: "https://www.linkedin.com/in/franciscojaviervalero",
}

export const publicPaths = ["/", "/doc", "/research", "/demo"] as const
export type PublicPath = (typeof publicPaths)[number]

export function pageCopy(path: PublicPath, language: "en" | "es") {
  const t = (es: string, en: string) => (language === "es" ? es : en)
  const [title, description] =
    path === "/"
      ? [
          t(
            "Sepia — Un sistema de diseño adaptativo",
            "Sepia — An adaptive design system"
          ),
          t(
            "Experiencias digitales que se adaptan a las personas sin perder su identidad.",
            "Digital experiences that adapt to people, without losing their identity."
          ),
        ]
      : path === "/research"
        ? [
            t("Investigación | Sepia", "Research | Sepia"),
            t(
              "Decisiones de diseño, métodos y límites de la evaluación.",
              "Design decisions, methods and evaluation limits."
            ),
          ]
        : path === "/doc"
          ? [
              t("Sistema | Sepia", "Design System | Sepia"),
              t(
                "Explora los componentes adaptativos de Sepia.",
                "Explore Sepia’s adaptive components."
              ),
            ]
          : [
              t("Chat de planificación | Sepia", "Planning chat | Sepia"),
              t(
                "Explora Sepia en un chat de planificación con respuestas simuladas.",
                "Explore Sepia in a planning chat with simulated responses."
              ),
            ]
  return { title, description }
}

export function pageMetadata(path: PublicPath): Metadata {
  const language = path === "/" ? "en" : "es"
  const copy = pageCopy(path, language)
  const images = ["/opengraph-image.png"]
  return {
    ...copy,
    alternates: { canonical: path },
    openGraph: {
      ...copy,
      url: path,
      images,
      type: "website",
      siteName: site.name,
      locale: language === "en" ? "en_US" : "es_ES",
    },
    twitter: { ...copy, images, card: "summary_large_image" },
  }
}
