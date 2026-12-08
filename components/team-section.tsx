"use client"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"

export function TeamSection() {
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

  const teamMembers = [
    {
      name: "Jose Arce Garro",
      position: "Gerente General",
      image: "/images/team/jose-arce-garro.jpg",
      description:
        "Líder visionario con más de 15 años de experiencia en el sector de seguridad electrónica y tecnología.",
      backgroundStyle: "dark",
    },
    {
      name: "Alicia Garro",
      position: "Gerente Administrativa y RR.HH.",
      image: "/images/team/alicia-garro-updated.png",
      description:
        "Experta en administración, gestión empresarial y recursos humanos, garantizando la eficiencia operativa de la empresa.",
      backgroundStyle: "light",
    },
    {
      name: "Allan Sánchez",
      position: "Jefe de Departamento Técnico", // Updated position from "Gerente de Operaciones" to "Jefe de Departamento Técnico"
      image: "/images/team/allan-sanchez-new.png",
      description:
        "Profesional responsable de liderar, coordinar y supervisar las operaciones técnicas de la organización.", // Updated description to match the new role details provided
      backgroundStyle: "dark",
    },
    {
      name: "Adriana Araya",
      position: "Coordinadora Administrativa",
      image: "/images/team/adriana-araya.png",
      description:
        "Coordinadora con experiencia en gestión administrativa y atención al cliente, destacada por su organización, liderazgo y compromiso con la excelencia.",
      backgroundStyle: "dark",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
            Nuestro <span className="text-amber-400">Equipo</span>
          </h2>
          <p
            className="text-lg text-gray-300 leading-relaxed"
            style={{
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
            }}
          >
            Contamos con un equipo multidisciplinario que une experiencia técnica, visión estratégica y un firme
            compromiso con el servicio al cliente. Cada integrante aporta su conocimiento especializado para ofrecerle
            soluciones de seguridad y tecnología confiables, innovadoras y de la más alta calidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`group relative transform transition-all duration-700 ${
                visibleCards[index] ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`,
              }}
            >
              <div className="relative mb-6 group-hover:scale-102 transition-transform duration-300">
                <div
                  className={`w-full h-80 rounded-lg overflow-hidden border-4 border-amber-400/30 group-hover:border-amber-400/60 transition-colors duration-300 text-center leading-9 bg-white`}
                >
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={`${member.name} - ${member.position}`}
                    width={300}
                    height={320}
                    className={`w-full h-full object-cover filter brightness-110 contrast-110 saturate-110`}
                    style={{
                      objectPosition: member.name === "Alicia Garro" ? "center center" : "center 15%",
                      transform: member.name === "Alicia Garro" ? "scale(1)" : "scale(1)",
                      backgroundColor: "white",
                    }}
                    loading="lazy"
                    quality={95}
                  />
                </div>
              </div>

              <div className="text-center">
                <h3
                  className="text-xl font-bold font-heading text-white mb-2 group-hover:text-amber-400 transition-colors duration-300"
                  style={{
                    textShadow: `
                      0 4px 8px rgba(0, 0, 0, 0.8),
                      0 2px 4px rgba(0, 0, 0, 0.6),
                      0 1px 2px rgba(0, 0, 0, 0.4)
                    `,
                    transform: "translateZ(0)",
                  }}
                >
                  {member.name}
                </h3>

                <p
                  className="text-amber-300 font-semibold mb-4 text-sm uppercase tracking-wide"
                  style={{
                    textShadow: `
                      0 2px 4px rgba(0, 0, 0, 0.8),
                      0 1px 2px rgba(0, 0, 0, 0.6)
                    `,
                  }}
                >
                  {member.position}
                </p>

                <p
                  className="text-gray-200 text-sm leading-relaxed"
                  style={{
                    textShadow: `
                      0 2px 4px rgba(0, 0, 0, 0.8),
                      0 1px 2px rgba(0, 0, 0, 0.6)
                    `,
                  }}
                >
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
