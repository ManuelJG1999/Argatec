"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

interface StarData {
  left: number
  top: number
  animationDuration: number
  animationDelay: number
}

export function AboutHeroSection() {
  const textRef = useRef<HTMLDivElement>(null)
  const [stars, setStars] = useState<StarData[]>([])

  useEffect(() => {
    const generateStars = (count: number): StarData[] => {
      return Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        animationDuration: 1.5 + Math.random() * 2,
        animationDelay: Math.random() * 3,
      }))
    }

    setStars(generateStars(60))

    const initAnimation = async () => {
      const anime = (await import("animejs")).default

      anime({
        targets: textRef.current?.children,
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1200,
        delay: anime.stagger(300),
        easing: "easeOutQuart",
      })
    }

    initAnimation()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/team-hero-bg.png"
          alt="Team Background"
          fill
          className="object-cover opacity-60 filter blur-sm"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-gray-900/50 to-black/40"></div>
      </div>

      <div className="absolute inset-0 opacity-15 z-10">
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {[...Array(400)].map((_, i) => (
            <div key={i} className="border border-amber-400/30" />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 z-10">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animation: `twinkle ${star.animationDuration}s ease-in-out infinite`,
              animationDelay: `${star.animationDelay}s`,
              filter: "drop-shadow(0 0 6px rgba(251, 191, 36, 0.9))",
              boxShadow: "0 0 10px rgba(251, 191, 36, 0.5)",
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-amber-400/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-white" ref={textRef}>
            <div className="flex justify-center mb-8">
              <div className="relative">
                <img
                  src="/images/argatec-shield-logo.png"
                  alt="Argatec Logo"
                  className="h-28 w-28 md:h-36 md:w-36 lg:h-40 lg:w-40 object-contain drop-shadow-2xl"
                />
                <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl scale-150 -z-10"></div>
              </div>
            </div>

            <h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white mb-8 leading-tight"
              style={{
                textShadow: `
                  0 4px 8px rgba(0, 0, 0, 0.7),
                  0 2px 4px rgba(0, 0, 0, 0.5),
                  0 1px 2px rgba(255, 255, 255, 0.1),
                  0 0 20px rgba(251, 191, 36, 0.3)
                `,
                transform: "translateZ(0)",
              }}
            >
              <span className="text-amber-400">Conozca al equipo</span>
              <br />
              que protege
              <br />
              <span className="text-amber-400">su tranquilidad</span>
            </h1>

            <p
              className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              style={{
                textShadow: `
                  0 2px 4px rgba(0, 0, 0, 0.7),
                  0 1px 2px rgba(0, 0, 0, 0.5)
                `,
              }}
            >
              Somos el equipo de profesionales que ha consolidado a Argatec como líder en soluciones de seguridad electrónica y tecnología en Costa Rica.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </section>
  )
}
