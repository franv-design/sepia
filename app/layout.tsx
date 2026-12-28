import type { Metadata } from "next"
import { site } from "./site"
import localFont from "next/font/local"

import "./globals.css"
import { PublicShell } from "./public-shell"
import { PreferenceSession } from "./preference-session"
import { cn } from "@/lib/utils"

const maiaSans = localFont({
  src: "./fonts/inter.ttf",
  variable: "--font-maia-sans",
  preload: false,
  weight: "100 900",
  display: "swap",
})

const maiaMono = localFont({
  src: "./fonts/geist-mono.ttf",
  variable: "--font-maia-mono",
  preload: false,
  weight: "100 900",
  display: "swap",
})

const fontSans = localFont({
  src: "./fonts/atkinson-hyperlegible-next.ttf",
  variable: "--font-ui-sans",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "Segoe UI Symbol", "sans-serif"],
})

const fontMono = localFont({
  src: "./fonts/atkinson-hyperlegible-mono.ttf",
  variable: "--font-ui-mono",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Cascadia Mono", "Consolas", "DejaVu Sans Mono", "monospace"],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.author, url: site.portfolio }],
  robots: { index: site.indexing },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        fontSans.variable,
        maiaSans.variable,
        maiaMono.variable
      )}
    >
      <body>
        <PreferenceSession>
          <PublicShell>{children}</PublicShell>
        </PreferenceSession>
      </body>
    </html>
  )
}
