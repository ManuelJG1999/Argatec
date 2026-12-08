"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { LoadingSpinner } from "./loading-spinner"

// Native SVG components
const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
)

const Mail = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.668-.072 4.948-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.644.069-4.849.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const Github = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

export function Footer() {
  const starsRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (typeof document === "undefined") return

    const createStar = () => {
      if (!starsRef.current) return

      const star = document.createElement("div")
      star.className = "absolute w-1 h-1 bg-amber-400 rounded-full animate-pulse"
      star.style.left = Math.random() * 100 + "%"
      star.style.top = Math.random() * 100 + "%"
      star.style.animationDelay = Math.random() * 3 + "s"
      star.style.animationDuration = Math.random() * 2 + 1 + "s"

      starsRef.current.appendChild(star)

      setTimeout(() => {
        if (star.parentNode) {
          star.parentNode.removeChild(star)
        }
      }, 5000)
    }

    const interval = setInterval(createStar, 300)
    return () => clearInterval(interval)
  }, [])

  const handleNavigation = (href: string) => {
    if (typeof window === "undefined") return

    // Handle anchor links on the same page
    if (href.startsWith("/#")) {
      const targetId = href.substring(2) // Remove "/#"
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
        return
      }
    }

    // Handle regular navigation with loading state
    setIsLoading(true)
    setTimeout(() => {
      window.location.href = href
    }, 100) // Reduced delay for faster response
  }

  const openWhatsApp = () => {
    if (typeof window !== "undefined") {
      window.open(
        "https://wa.me/50672211112?text=Hola, me interesa conocer más sobre sus servicios de seguridad electrónica.",
        "_blank",
      )
    }
  }

  return (
    <>
      {isLoading && <LoadingSpinner />}

      <footer className="bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div ref={starsRef} className="absolute inset-0 pointer-events-none z-0"></div>

        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
            {[...Array(144)].map((_, i) => (
              <div key={i} className="border border-amber-600/20" />
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <Image
                    src="/images/golden-shield-logo.png"
                    alt="Argatec Shield Logo"
                    width={50}
                    height={50}
                    className="h-12 w-auto"
                    priority
                  />
                  <div className="absolute -inset-2 bg-amber-500/20 rounded-full blur-lg animate-pulse" />
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                Más de una década protegiendo lo que más importa. Somos líderes en soluciones de seguridad electrónica
                integral con asesoría personalizada y respaldo certificado.
              </p>

              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/Argatec.sa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-amber-600/10 rounded-full border border-amber-600/20 text-amber-500 hover:bg-amber-600 hover:text-black transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/argatec_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-amber-600/10 rounded-full border border-amber-600/20 text-amber-500 hover:bg-amber-600 hover:text-black transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold font-heading mb-6 text-amber-500 text-lg">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavigation("/")
                    }}
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/nosotros"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavigation("/nosotros")
                    }}
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Nosotros
                  </Link>
                </li>
                <li>
                  <Link
                    href="/servicios"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavigation("/servicios")
                    }}
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link
                    href="/proyectos"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavigation("/proyectos")
                    }}
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Proyectos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavigation("/blog")
                    }}
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Blog
                  </Link>
                </li>
                <li>
                  <a
                    href="https://ajax.systems/es/tools/configurator/argatec/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Kit de Ensamble Ajax
                    <svg
                      className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <button
                    onClick={openWhatsApp}
                    className="text-gray-300 hover:text-amber-500 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Contáctanos
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold font-heading mb-6 text-amber-500 text-lg">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex space-x-3 group items-center">
                  <div className="p-2 bg-amber-600/10 rounded-lg border border-amber-600/20 group-hover:bg-amber-600/20 transition-colors">
                    <Phone className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="text-gray-300">
                    <div className="hover:text-amber-500 transition-colors">+506 7221-1112</div>
                  </div>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="p-2 bg-amber-600/10 rounded-lg border border-amber-600/20 group-hover:bg-amber-600/20 transition-colors">
                    <Mail className="h-4 w-4 text-amber-500" />
                  </div>
                  <span className="text-gray-300 hover:text-amber-500 transition-colors">gestion@argatec.cr</span>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="p-2 bg-amber-600/10 rounded-lg border border-amber-600/20 group-hover:bg-amber-600/20 transition-colors">
                    <MapPin className="h-4 w-4 text-amber-500" />
                  </div>
                  <span className="text-gray-300 hover:text-amber-500 transition-colors">San José, Costa Rica</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-amber-500/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <p className="text-gray-400 text-sm">© 2025 Argatec. Todos los derechos reservados.</p>
              </div>

              <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm mb-4 md:mb-0">
                <span>Designed by:</span>
                <a
                  href="https://github.com/ManuelJG1999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 hover:text-amber-500 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>ManuelJG1999</span>
                </a>
              </div>

              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  Política de Privacidad
                </a>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  Términos de Servicio
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
