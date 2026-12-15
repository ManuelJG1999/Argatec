"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ExpoBanner } from "@/components/expo-banner"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"

const ArrowLeft = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
)

const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

export default function EventoAjaxPost() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  const mediaItems = [
    { type: "image", src: "/images/ajax-evento-1.jpeg" },
    { type: "image", src: "/images/ajax-evento-2.jpeg" },
    { type: "image", src: "/images/ajax-evento-3.jpeg" },
    { type: "image", src: "/images/ajax-evento-4.jpeg" },
    { type: "image", src: "/images/ajax-evento-5.jpeg" },
    { type: "image", src: "/images/ajax-evento-6.jpeg" },
    { type: "image", src: "/images/ajax-evento-7.jpeg" },
    { type: "image", src: "/images/ajax-evento-8.jpeg" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % mediaItems.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [mediaItems.length])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedData = () => {
      video.muted = true
      // Browsers may block autoplay until the user interacts; the video controls remain available.
      video.play().catch(() => {})
    }

    video.addEventListener("loadeddata", handleLoadedData)

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData)
    }
  }, [])

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? mediaItems.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % mediaItems.length)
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
              <span className="group-hover:-translate-x-1 transition-transform inline-block">
                <ArrowLeft />
              </span>
              Volver al Blog
            </Link>

            <header className="mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Presentación de Nuevos Equipos Ajax
              </h1>
            </header>

            <div className="mb-12 grid lg:grid-cols-2 gap-8">
              <div className="rounded-2xl overflow-hidden bg-gray-800/50 border border-amber-400/20">
                <div className="relative w-full aspect-video">
                  <iframe
                    src="https://www.youtube.com/embed/1SZi7jUNWdo?autoplay=1&mute=1&loop=1&playlist=1SZi7jUNWdo"
                    title="Presentación Ajax - Video Principal"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full rounded-2xl"
                  />
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-gray-800/50 border border-amber-400/20">
                <div className="relative w-full aspect-video">
                  <img
                    src={mediaItems[currentImageIndex].src || "/placeholder.svg"}
                    alt={`Imagen del evento Ajax ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/images/whatsapp-20image-202025-11-27-20at-201.jpeg"
                    }}
                  />

                  <button
                    onClick={goToPrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-amber-400/30 hover:border-amber-400/60"
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-amber-400/30 hover:border-amber-400/60"
                    aria-label="Imagen siguiente"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {mediaItems.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex ? "bg-amber-400 w-8" : "bg-white/50 hover:bg-white/80"
                        }`}
                        aria-label={`Ir a imagen ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-invert prose-lg max-w-none">
              <div className="bg-gray-800/30 border border-amber-400/20 rounded-xl p-8 mb-8">
                <p className="text-xl text-gray-200 leading-relaxed mb-0">
                  <strong className="text-white">Día:</strong> Jueves 20 de noviembre, 2025
                  <br />
                  <strong className="text-white">Lugar:</strong> Novacinemas Escazú
                  <br />
                  <strong className="text-white">Evento:</strong> Presentación de Nuevos Equipos Ajax
                </p>
              </div>

              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  El equipo de Argatec asistió al evento de presentación de los nuevos equipos Ajax, una jornada
                  exclusiva donde pudimos conocer de primera mano las últimas innovaciones en sistemas de seguridad
                  inalámbrica. Este evento nos permitió profundizar en las características técnicas de los nuevos
                  dispositivos y explorar las posibilidades que ofrecen para nuestros clientes.
                </p>

                <p>
                  <strong className="text-amber-400">Ajax Systems</strong> sigue destacándose como líder en seguridad
                  electrónica con tecnología de punta y diseño intuitivo. Durante la presentación, tuvimos la
                  oportunidad de interactuar con los nuevos productos, comprender sus aplicaciones y visualizar cómo
                  estas soluciones pueden adaptarse a las necesidades específicas de cada proyecto.
                </p>

                <p>
                  Como distribuidores certificados de Ajax, nos comprometemos a mantenernos a la vanguardia tecnológica
                  para ofrecer a nuestros clientes las mejores opciones en seguridad electrónica. Este tipo de eventos
                  refuerza nuestro conocimiento y nos permite brindar un servicio de asesoría más completo y
                  especializado.
                </p>

                <p className="font-semibold text-amber-400">
                  Gracias a Ajax Systems por la invitación. Seguimos creciendo y aprendiendo para servirte mejor.
                </p>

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
