import type React from "react"
import Footer from "./components/footer"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata = {
  title: "Pablo Molina | River Plate",
  description: "Blog de Pablo Molina sobre el Club Atlético River Plate. Entrevistas, artículos, análisis y toda la información del Millonario.",
  generator: "v0.dev",
  openGraph: {
    title: "Pablo Molina | River Plate",
    description: "Blog de Pablo Molina sobre el Club Atlético River Plate. Entrevistas, artículos, análisis y toda la información del Millonario.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="min-h-screen">
            {children}
            <Footer />
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
