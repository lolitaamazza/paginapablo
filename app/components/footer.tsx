import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-5">
        <div className="py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image
              src="/river-plate-escudo.jpg"
              alt="Escudo River Plate"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div>
              <p className="font-bold text-lg">Pablo Molina</p>
              <p className="text-sm text-muted-foreground">Periodista - River Plate</p>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <Link 
              href="/" 
              className="text-sm text-muted-foreground hover:text-red-600 transition-colors"
            >
              Inicio
            </Link>
            <Link 
              href="#articulos" 
              className="text-sm text-muted-foreground hover:text-red-600 transition-colors"
            >
              Artículos
            </Link>
            <Link 
              href="#newsletter" 
              className="text-sm text-muted-foreground hover:text-red-600 transition-colors"
            >
              Suscribirse
            </Link>
          </nav>
        </div>
        <div className="border-t py-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Pablo Molina. Todos los derechos reservados.</p>
          <p className="mt-1">Club Atlético River Plate - El más grande de Argentina</p>
        </div>
      </div>
    </footer>
  )
}
