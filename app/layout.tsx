import type React from "react"
import { SiteShell } from "@/components/site-shell"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { BRAND } from "@/lib/luxecircle-data"
import { Fraunces, Manrope } from "next/font/google"
import "./globals.css"

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const siteUrl = BRAND.siteUrl

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} · AI-vetted real estate across India & Sri Lanka`,
    template: `%s · ${BRAND.name}`,
  },
  description: BRAND.subHeadline,
  applicationName: BRAND.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND.name,
    title: BRAND.name,
    description: BRAND.subHeadline,
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description: BRAND.subHeadline,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans-body">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <SiteShell>{children}</SiteShell>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
