import Link from "next/link"

const CalendarIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const ArrowRightIcon = () => (
  null
)

export function LatestBlogPosts() {
  const posts = [
    {
      slug: "evento-ajax-2025",
      title: "Presentación de Nuevos Equipos Ajax",
      excerpt:
        "El equipo de Argatec asistió al evento de presentación de los nuevos equipos Ajax en Novacinemas Escazú, conociendo las últimas innovaciones en seguridad inalámbrica.",
      date: "20 de noviembre, 2025",
      category: "Eventos",
    },
    {
      slug: "expo-seguridad-2025",
      title: "Expo Seguridad 2025: Una Jornada de Conexiones y Crecimiento",
      excerpt:
        "El equipo de Argatec participó en la Expo Seguridad 2025, donde tuvimos la oportunidad de acercarnos a clientes, aliados y nuevos contactos.",
      date: "5 de noviembre, 2025",
      category: "Eventos",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent" />

      <div className="container mx-auto max-w-7xl relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Últimas{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Noticias</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Mantente al día con nuestros eventos, proyectos destacados y novedades del sector.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto justify-items-center">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-amber-400/20 hover:border-amber-400/50 transition-all duration-300 hover:transform hover:scale-105 p-8 h-full w-full max-w-md"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-amber-500 text-white rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                <CalendarIcon />
                <span>{post.date}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-300 text-base mb-6 leading-relaxed flex-grow">{post.excerpt}</p>
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm mt-auto">
                Leer más
                <span className="group-hover:translate-x-2 transition-transform inline-block">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:from-amber-400 hover:to-amber-500 font-medium px-8 py-6 rounded-full shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105 border border-amber-400/50 text-base inline-flex items-center gap-2 cursor-pointer">
              Ver Todas las Noticias
              <ArrowRightIcon />
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
