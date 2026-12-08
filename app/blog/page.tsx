import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ExpoBanner } from "@/components/expo-banner"
import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"

export default function BlogPage() {
  const posts = [
    {
      slug: "evento-ajax-2025",
      title: "Presentación de Nuevos Equipos Ajax",
      excerpt:
        "El equipo de Argatec asistió al evento de presentación de los nuevos equipos Ajax en Novacinemas Escazú, conociendo las últimas innovaciones en seguridad inalámbrica.",
      date: "20 de noviembre, 2025",
      category: "Eventos",
      featured: true,
    },
    {
      slug: "expo-seguridad-2025",
      title: "Expo Seguridad 2025: Una Jornada de Conexiones y Crecimiento",
      excerpt:
        "El equipo de Argatec participó en la Expo Seguridad 2025, donde tuvimos la oportunidad de acercarnos a clientes, aliados y nuevos contactos.",
      date: "5 de noviembre, 2025",
      category: "Eventos",
      featured: false,
    },
  ]

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <ExpoBanner />
      <Header />

      <main className="pt-[88px]">
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Blog{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                  Argatec
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                Mantente al día con las últimas noticias, eventos y novedades del sector de seguridad electrónica.
              </p>
            </div>
          </div>
        </section>

        {featuredPost && (
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-6xl">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Destacado</h2>
              </div>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group relative block overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-amber-400/20 hover:border-amber-400/50 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="p-8 md:p-12">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold bg-amber-500 text-white rounded-full">
                      {featuredPost.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6 group-hover:text-amber-400 transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-3xl">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-2 text-amber-400 font-semibold text-lg">
                    Leer artículo completo
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {otherPosts.length > 0 && (
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-6xl">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Más Noticias</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {otherPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group relative block overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-amber-400/20 hover:border-amber-400/50 transition-all duration-300 hover:transform hover:scale-105 p-8"
                  >
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-semibold bg-amber-500 text-white rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-300 text-base mb-6 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                      Leer más
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
