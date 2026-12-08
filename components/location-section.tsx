"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect, useRef } from "react"

const Clock = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

export function LocationSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {[...Array(400)].map((_, i) => (
            <div key={i} className="border border-amber-400/20" />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-bold font-heading text-white mb-6 transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{
              textShadow: `
                0 4px 8px rgba(0, 0, 0, 0.5),
                0 2px 4px rgba(0, 0, 0, 0.3),
                0 1px 2px rgba(255, 255, 255, 0.1)
              `,
              transform: "translateZ(0)",
            }}
          >
            Información de <span className="text-amber-400">Contacto</span>
          </h2>
          <p
            className={`text-lg text-gray-300 leading-relaxed transition-all duration-1000 delay-200 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
            }}
          >
            Estamos aquí para ayudarte con todas tus necesidades de seguridad electrónica y tecnología.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Business Hours Card */}
          <Card
            className={`bg-black/80 backdrop-blur-md border-gray-700/50 hover:border-amber-400/60 transition-all duration-700 card-elegant hover:shadow-2xl hover:shadow-amber-400/20 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{
              transitionDelay: "400ms",
              boxShadow: `
                0 10px 25px -5px rgba(0, 0, 0, 0.6),
                0 20px 40px -10px rgba(0, 0, 0, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.1),
                inset 0 -1px 0 rgba(0, 0, 0, 0.2)
              `,
            }}
          >
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-amber-400/10 p-4 rounded-xl mr-4">
                  <Clock className="h-8 w-8 text-amber-400" />
                </div>
                <h3
                  className="text-2xl font-bold font-heading text-white"
                  style={{
                    textShadow: `
                      0 4px 8px rgba(0, 0, 0, 0.5),
                      0 2px 4px rgba(0, 0, 0, 0.3),
                      0 1px 2px rgba(255, 255, 255, 0.1)
                    `,
                    transform: "translateZ(0)",
                  }}
                >
                  Horario de Atención
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Lunes a Viernes:</span>
                  <span className="text-amber-400 font-bold">7:00 AM - 5:00 PM</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info Card */}
        </div>
      </div>
    </section>
  )
}
