"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ExpoBanner } from "@/components/expo-banner"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function ExpoSeguridadPost() {
  const galleryImages = [
    {
      src: "/images/img-20251105-wa0096.jpg",
      alt: "Equipo Argatec completo en Expo Seguridad 2025",
    },
    {
      src: "/images/20251105-155005.jpg",
      alt: "Equipo Argatec interactuando con clientes",
    },
    {
      src: "/images/img-20251105-wa0087.jpg",
      alt: "Vista general del evento Expo Seguridad",
    },
    {
      src: "/images/20251105-163650.jpg",
      alt: "Presentación a clientes en el stand",
    },
    {
      src: "/images/img-20251105-wa0083.jpg",
      alt: "Cámara de seguridad de alta tecnología",
    },
    {
      src: "/images/img-20251105-wa0084.jpg",
      alt: "Sistemas de alarma y detección de incendios",
    },
    {
      src: "/images/20251105-153546.jpg",
      alt: "Monitor con cámaras térmicas y de seguridad",
    },
    {
      src: "/images/img-20251105-wa0085.jpg",
      alt: "Display de cámaras Dahua Technology",
    },
    {
      src: "/images/img-20251105-wa0113.jpg",
      alt: "Foto grupal del equipo Argatec",
    },
    {
      src: "/images/img-20251105-wa0081-20-281-29.jpg",
      alt: "Equipo Argatec atendiendo visitantes",
    },
    {
      src: "/images/img-20251105-wa0082.jpg",
      alt: "Panorámica del salón de exposición",
    },
    {
      src: "/images/img-20251105-wa0080.jpg",
      alt: "Presentación del equipo a grupo de visitantes",
    },
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [galleryImages.length])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <ExpoBanner />
      <Header />

      <main className="pt-[88px]">
        <article className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors mb-8 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Volver al Blog
            </Link>

            <header className="mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Expo Seguridad 2025: Una Jornada de Conexiones y Crecimiento
              </h1>
            </header>

            <div className="mb-12 grid lg:grid-cols-2 gap-8">
              <div className="rounded-2xl overflow-hidden">
                <div className="relative w-full aspect-square">
                  <iframe
                    src="https://www.youtube.com/embed/mdgBpbbhe8k?autoplay=1&mute=1&loop=1&playlist=mdgBpbbhe8k&controls=1"
                    title="Argatec en Expo Seguridad 2025"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full rounded-2xl"
                  />
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-gray-800/50 border border-amber-400/20 relative">
                <div className="relative w-full aspect-square">
                  <Image
                    src={galleryImages[currentImageIndex].src || "/placeholder.svg"}
                    alt={galleryImages[currentImageIndex].alt}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="absolute inset-0 flex items-center justify-between p-4">
                  <Button
                    onClick={prevImage}
                    variant="ghost"
                    size="icon"
                    className="bg-black/50 hover:bg-black/70 text-white rounded-full w-12 h-12"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                  <Button
                    onClick={nextImage}
                    variant="ghost"
                    size="icon"
                    className="bg-black/50 hover:bg-black/70 text-white rounded-full w-12 h-12"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? "bg-amber-400 w-8" : "bg-white/50 hover:bg-white/70"
                      }`}
                      aria-label={`Ir a imagen ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="prose prose-invert prose-lg max-w-none">
              <div className="bg-gray-800/30 border border-amber-400/20 rounded-xl p-8 mb-8">
                <p className="text-xl text-gray-200 leading-relaxed mb-0">
                  <strong className="text-white">Día:</strong> Martes 5 de noviembre, 2025
                  <br />
                  <strong className="text-white">Lugar:</strong> Centro de Convenciones del Hotel Barceló San José
                  Palacio
                  <br />
                  <strong className="text-white">Evento:</strong> Expo Seguridad 2025
                </p>
              </div>

              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  El equipo de Argatec participó en la Expo Seguridad 2025, donde tuvimos la oportunidad de acercarnos a
                  clientes, aliados y nuevos contactos. Cada saludo y cada conversación reforzó lo que para nosotros es
                  esencial: construir relaciones profesionales basadas en confianza y cercanía.
                </p>

                <p>
                  Nuestro estilo dejó huella. En cada intercambio resaltó un mensaje claro:{" "}
                  <strong className="text-amber-400">
                    somos una empresa familiar, con profundo conocimiento del sector, y una trayectoria que nos respalda
                  </strong>
                  . Nuestra experiencia, capacidad técnica y compromiso marcan la diferencia.
                </p>

                <p>
                  También fue una oportunidad para conocer mejor a las personas detrás de las empresas que conforman
                  este importante nicho. Diálogos en español, algún intercambio en inglés con representantes de marca, y
                  muchas ideas compartidas que abren camino a futuras colaboraciones.
                </p>

                <p>Regresamos satisfechos, motivados y con nuevos proyectos por delante.</p>

                <p className="font-semibold text-amber-400">Gracias a quienes se acercaron. Seguimos avanzando.</p>

                <p className="text-2xl font-bold text-white mt-12">
                  Argatec
                  <br />
                  <span className="text-amber-500">Su seguridad</span> NO es un juego.
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
