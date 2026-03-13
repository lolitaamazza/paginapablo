export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  category: "entrevista" | "articulo" | "opinion" | "partido"
  coverImage: string
  author: {
    name: string
    avatar: string
  }
  content?: string
}

export const posts: Post[] = [
  {
    slug: "gallardo-regreso-monumental",
    title: "El regreso de Gallardo: Una nueva era comienza en el Monumental",
    excerpt: "Marcelo Gallardo volvió a River Plate y el Monumental estalló de emoción. Analizamos qué significa este regreso para el club y los desafíos que le esperan al Muñeco en su segunda etapa.",
    date: "2025-01-25",
    category: "articulo",
    coverImage: "/images/gallardo-regreso.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  },
  {
    slug: "entrevista-enzo-perez",
    title: "Entrevista exclusiva con Enzo Pérez: 'River es mi casa'",
    excerpt: "En una charla íntima, Enzo Pérez nos cuenta sus mejores momentos con la camiseta millonaria, aquella noche histórica como arquero y sus planes para el futuro.",
    date: "2025-01-22",
    category: "entrevista",
    coverImage: "/images/enzo-perez.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  },
  {
    slug: "analisis-tactica-river-2025",
    title: "La evolución táctica de River en 2025",
    excerpt: "Un análisis profundo de cómo River Plate ha evolucionado tácticamente, los nuevos esquemas de juego y las piezas clave del equipo para esta temporada.",
    date: "2025-01-20",
    category: "articulo",
    coverImage: "/images/tactica-river.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  },
  {
    slug: "historia-copas-libertadores",
    title: "Las 4 Libertadores de River: Un recorrido por la gloria",
    excerpt: "Desde 1986 hasta 2018, repasamos las cuatro conquistas de River Plate en la Copa Libertadores y los momentos que marcaron la historia del club.",
    date: "2025-01-18",
    category: "articulo",
    coverImage: "/images/libertadores.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  },
  {
    slug: "opinion-refuerzos-temporada",
    title: "Los refuerzos que River necesita para la Libertadores",
    excerpt: "Mi análisis sobre las posiciones que River debe reforzar para competir en la Copa Libertadores 2025 y los nombres que suenan en Núñez.",
    date: "2025-01-15",
    category: "opinion",
    coverImage: "/images/refuerzos.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  },
  {
    slug: "river-vs-boca-superclasico",
    title: "Previa del Superclásico: River va por la victoria en la Bombonera",
    excerpt: "Todo lo que tenés que saber sobre el próximo Superclásico. Formaciones probables, análisis de ambos equipos y mi pronóstico para el partido más importante del fútbol argentino.",
    date: "2025-01-12",
    category: "partido",
    coverImage: "/images/superclasico.jpg",
    author: {
      name: "Pablo Molina",
      avatar: "/images/pablo-molina.jpg"
    }
  }
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug)
}

export function getLatestPosts(count: number = 6): Post[] {
  return posts.slice(0, count)
}

export function getPostsByCategory(category: Post["category"]): Post[] {
  return posts.filter(post => post.category === category)
}
