import Image from "next/image"
import Link from "next/link"
import { ThemeToggle } from "./theme-toggle"

export function Intro() {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between py-8 mb-8 border-b-4 border-red-600">
      <Link href="/" className="flex items-center gap-4 group">
        <Image
          src="/river-plate-escudo.jpg"
          alt="Escudo River Plate"
          width={70}
          height={70}
          className="rounded-full border-2 border-red-600"
        />
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground group-hover:text-red-600 transition-colors">
            Pablo Molina
          </h1>
          <p className="text-red-600 font-medium text-sm md:text-base">
            Club Atlético River Plate
          </p>
        </div>
      </Link>
      <nav className="flex items-center gap-6 mt-6 md:mt-0">
        <Link 
          href="/" 
          className="text-sm font-medium hover:text-red-600 transition-colors"
        >
          Inicio
        </Link>
        <Link 
          href="#articulos" 
          className="text-sm font-medium hover:text-red-600 transition-colors"
        >
          Artículos
        </Link>
        <Link 
          href="#newsletter" 
          className="text-sm font-medium hover:text-red-600 transition-colors"
        >
          Suscribirse
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  )
}
