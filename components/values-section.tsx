"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect, useRef } from "react"

const Heart = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const Lightbulb = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
)

const Award = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
)

const Users = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const Zap = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)

export function ValuesSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cardRefs.current.findIndex((ref) => ref === entry.target)
          if (index !== -1) {
            setVisibleCards((prev) => {
              const newVisible = [...prev]
              newVisible[index] = entry.isIntersecting
              return newVisible
            })
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  const values = [
    {
      title: "Responsabilidad",
      icon: Heart,
      description:
        "Asumimos con seriedad y compromiso cada tarea, cumpliendo nuestros deberes con puntualidad, transparencia y respeto por los recursos de la empresa y de nuestros clientes.",
    },
    {
      title: "Humildad",
      icon: Users,
      description:
        "Reconocemos que siempre hay espacio para aprender, crecer y mejorar. Escuchamos con apertura, trabajamos con sencillez y valoramos las ideas y aportes de todos los miembros del equipo.",
    },
    {
      title: "Compromiso",
      icon: Award,
      description:
        "Nos dedicamos con entrega total a cada proyecto, actuando con integridad y priorizando la seguridad y satisfacción de quienes confían en nuestros servicios.",
    },
    {
      title: "Liderazgo",
      icon: Lightbulb,
      description:
        "Guiamos con el ejemplo, promovemos la iniciativa y motivamos al equipo hacia una cultura de excelencia, colaboración y mejora continua.",
    },
    {
      title: "Eficiencia",
      icon: Zap,
      description:
        "Optimizamos nuestros recursos y procesos para brindar soluciones de calidad en el menor tiempo posible, manteniendo altos estándares de servicio y resultados efectivos.",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {[...Array(400)].map((_, i) => (
            <div key={i} className="border border-amber-600/10" />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold font-heading text-white mb-6"
            style={{
              textShadow: `
                0 4px 8px rgba(0, 0, 0, 0.5),
                0 2px 4px rgba(0, 0, 0, 0.3),
                0 1px 2px rgba(255, 255, 255, 0.1)
              `,
              transform: "translateZ(0)",
            }}
          >
            Valores <span className="text-amber-400">Esenciales</span>
          </h2>
          <p
            className="text-lg text-gray-300 leading-relaxed"
            style={{
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
            }}
          >
            Los principios fundamentales que definen nuestra cultura organizacional y guían cada una de nuestras
            acciones.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Primera fila: 3 tarjetas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {values.slice(0, 3).map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`bg-black/80 backdrop-blur-md border border-gray-700/50 hover:border-amber-400/60 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:bg-black/90 group relative overflow-hidden ${
                    visibleCards[index] ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${index * 150}ms`,
                    boxShadow: `
                      0 10px 25px -5px rgba(0, 0, 0, 0.6),
                      0 20px 40px -10px rgba(0, 0, 0, 0.4),
                      inset 0 1px 0 rgba(255, 255, 255, 0.1),
                      inset 0 -1px 0 rgba(0, 0, 0, 0.2)
                    `,
                  }}
                >
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-amber-400/30 transition-colors duration-300">
                        <IconComponent className="w-6 h-6 text-amber-400 group-hover:text-amber-300" />
                      </div>
                      <h3
                        className="text-xl font-bold font-heading text-white group-hover:text-amber-400 transition-colors duration-300"
                        style={{
                          textShadow: `
                            0 4px 8px rgba(0, 0, 0, 0.5),
                            0 2px 4px rgba(0, 0, 0, 0.3),
                            0 1px 2px rgba(255, 255, 255, 0.1)
                          `,
                          transform: "translateZ(0)",
                        }}
                      >
                        {value.title}
                      </h3>
                    </div>

                    <p
                      className="text-gray-300 text-sm leading-relaxed"
                      style={{
                        textShadow: `
                          0 2px 4px rgba(0, 0, 0, 0.5),
                          0 1px 2px rgba(0, 0, 0, 0.3)
                        `,
                      }}
                    >
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Segunda fila: 2 tarjetas centradas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.slice(3, 5).map((value, index) => {
              const IconComponent = value.icon
              const actualIndex = index + 3
              return (
                <Card
                  key={actualIndex}
                  ref={(el) => (cardRefs.current[actualIndex] = el)}
                  className={`bg-black/80 backdrop-blur-md border border-gray-700/50 hover:border-amber-400/60 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:bg-black/90 group relative overflow-hidden ${
                    visibleCards[actualIndex] ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${actualIndex * 150}ms`,
                    boxShadow: `
                      0 10px 25px -5px rgba(0, 0, 0, 0.6),
                      0 20px 40px -10px rgba(0, 0, 0, 0.4),
                      inset 0 1px 0 rgba(255, 255, 255, 0.1),
                      inset 0 -1px 0 rgba(0, 0, 0, 0.2)
                    `,
                  }}
                >
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-amber-400/30 transition-colors duration-300">
                        <IconComponent className="w-6 h-6 text-amber-400 group-hover:text-amber-300" />
                      </div>
                      <h3
                        className="text-xl font-bold font-heading text-white group-hover:text-amber-400 transition-colors duration-300"
                        style={{
                          textShadow: `
                            0 4px 8px rgba(0, 0, 0, 0.5),
                            0 2px 4px rgba(0, 0, 0, 0.3),
                            0 1px 2px rgba(255, 255, 255, 0.1)
                          `,
                          transform: "translateZ(0)",
                        }}
                      >
                        {value.title}
                      </h3>
                    </div>

                    <p
                      className="text-gray-300 text-sm leading-relaxed"
                      style={{
                        textShadow: `
                          0 2px 4px rgba(0, 0, 0, 0.5),
                          0 1px 2px rgba(0, 0, 0, 0.3)
                        `,
                      }}
                    >
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
