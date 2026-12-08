"use client"

import { useEffect, useRef, useState } from "react"
import { MouseFollowingLogo } from "@/components/mouse-following-logo"

interface StarData {
  left: number
  top: number
  animationDelay: number
  animationDuration: number
  scale: number
}

export function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null)
  const [stars, setStars] = useState<StarData[]>([])
  const [smallStars, setSmallStars] = useState<StarData[]>([])
  const [displayedText, setDisplayedText] = useState("")
  const [currentWordIndex, setCurrentWordIndex] = useState(0)

  const typewriterText = "Su seguridad NO es un juego."
  const words = typewriterText.split(" ")

  useEffect(() => {
    const generateStars = (count: number): StarData[] => {
      return Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        animationDelay: Math.random() * 3,
        animationDuration: 2 + Math.random() * 2,
        scale: 0.5 + Math.random() * 1.5,
      }))
    }

    setStars(generateStars(50))
    setSmallStars(generateStars(30))

    const animateText = () => {
      if (textRef.current?.children) {
        Array.from(textRef.current.children).forEach((child, index) => {
          const element = child as HTMLElement
          element.style.opacity = "0"
          element.style.transform = "translateY(50px)"
          element.style.transition = "all 1s cubic-bezier(0.4, 0, 0.2, 1)"

          setTimeout(() => {
            element.style.opacity = "1"
            element.style.transform = "translateY(0)"
          }, index * 200)
        })
      }
    }

    setTimeout(() => {
      animateText()
    }, 100)
  }, [])

  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const typewriterEffect = () => {
      if (currentWordIndex < words.length) {
        const currentWords = words.slice(0, currentWordIndex + 1).join(" ")
        setDisplayedText(currentWords)
        setCurrentWordIndex((prev) => prev + 1)

        timeoutId = setTimeout(typewriterEffect, 400)
      } else {
        timeoutId = setTimeout(() => {
          setCurrentWordIndex(0)
          setDisplayedText("")
        }, 4000)
      }
    }

    timeoutId = setTimeout(typewriterEffect, 800)

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [currentWordIndex, words])

  const renderTypewriterText = () => {
    return displayedText.split(" ").map((word, index) => (
      <span key={index}>
        {word === "NO" ? <span className="text-amber-400 font-bold">{word}</span> : word}
        {index < displayedText.split(" ").length - 1 && " "}
      </span>
    ))
  }

  const handleServiciosClick = () => {
    window.location.href = "/servicios"
  }

  const handleCotizacionClick = () => {
    const contactSection = document.getElementById("contacto")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = "/#contacto"
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {stars.map((star, i) => (
          <div
            key={`star-large-${i}`}
            className="absolute w-1 h-1 bg-amber-400 rounded-full"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animation: `twinkle ${star.animationDuration}s ease-in-out infinite`,
              animationDelay: `${star.animationDelay}s`,
              transform: `scale(${star.scale})`,
            }}
          />
        ))}
        {smallStars.map((star, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-0.5 h-0.5 bg-amber-400 rounded-full"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animation: `twinkle ${star.animationDuration}s ease-in-out infinite`,
              animationDelay: `${star.animationDelay}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-[10]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-20 sm:py-24">
          <div ref={textRef} className="text-white flex flex-col justify-center order-2 lg:order-1 px-4 lg:px-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading text-white mb-4 sm:mb-6 leading-tight text-center lg:text-left">
              <span className="text-amber-400 font-bold">ARGATEC</span>
              <br />
              <span className="inline-block min-h-[1.8em] sm:min-h-[2.2em] lg:min-h-[2.4em] leading-tight">
                {displayedText && renderTypewriterText()}
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 sm:mb-10 lg:mb-12 max-w-2xl leading-relaxed text-center lg:text-left mx-auto lg:mx-0 px-4 lg:px-0">
              Más de una década de experiencia brindando seguridad electrónica integral, asesoría personalizada y
              respaldo certificado para proteger lo que más importa.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 lg:mb-12 max-w-2xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-400 mb-1">+10</div>
                <div className="text-xs sm:text-sm text-gray-400">Años en el Mercado</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-400 mb-1">24/7</div>
                <div className="text-xs sm:text-sm text-gray-400">Soporte Continuo</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-400 mb-1">+200</div>
                <div className="text-xs sm:text-sm text-gray-400">Proyectos Completados</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center relative z-[100] mt-auto pt-8">
              <button
                onClick={handleServiciosClick}
                className="bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-bold text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-amber-400/50 w-full sm:w-auto cursor-pointer border-none"
                style={{
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2), inset 0 -2px 4px rgba(0, 0, 0, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.3)",
                }}
              >
                Conoce Nuestros Servicios
              </button>
              <button
                onClick={handleCotizacionClick}
                className="bg-gradient-to-b from-transparent to-transparent hover:from-amber-400/10 hover:to-amber-400/5 text-amber-400 hover:text-amber-300 border-2 border-amber-400 hover:border-amber-300 font-bold text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto cursor-pointer"
                style={{
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2), inset 0 -1px 2px rgba(251, 191, 36, 0.3)",
                }}
              >
                Solicitar Cotización
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center order-1 lg:order-2 mb-8 lg:mb-0 min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[500px] px-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <MouseFollowingLogo />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
