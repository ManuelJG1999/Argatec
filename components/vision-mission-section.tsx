"use client"

import { useState, useEffect, useRef } from "react"

export function VisionMissionSection() {
  const [visibleSections, setVisibleSections] = useState<boolean[]>([])
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = sectionRefs.current.findIndex((ref) => ref === entry.target)
          if (index !== -1) {
            setVisibleSections((prev) => {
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

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  const visionMission = [
    {
      title: "Visión",
      content:
        "Ser la empresa líder en soluciones de seguridad electrónica en Costa Rica, reconocida por su innovación, calidad de servicio y compromiso con la protección de hogares y empresas.",
    },
    {
      title: "Misión",
      content:
        "Brindar soluciones integrales de seguridad electrónica que garanticen la tranquilidad de nuestros clientes, mediante un equipo profesional, tecnología de vanguardia y un servicio confiable, ágil y personalizado.",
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
        <div className="max-w-4xl mx-auto text-center space-y-16">
          {visionMission.map((item, index) => (
            <div
              key={index}
              ref={(el) => (sectionRefs.current[index] = el)}
              className={`transform transition-all duration-700 ${
                visibleSections[index] ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 300}ms`,
              }}
            >
              <h3
                className="text-3xl md:text-4xl font-bold font-heading text-amber-400 mb-8"
                style={{
                  textShadow: `
                    0 4px 8px rgba(0, 0, 0, 0.5),
                    0 2px 4px rgba(0, 0, 0, 0.3),
                    0 1px 2px rgba(255, 255, 255, 0.1)
                  `,
                  transform: "translateZ(0)",
                }}
              >
                {item.title}
              </h3>
              <p
                className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto"
                style={{
                  textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                }}
              >
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
