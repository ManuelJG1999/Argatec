"use client"

import { useEffect, useState, useRef } from "react"
import { useScrollDirection } from "./use-scroll-direction"

interface UseScrollRevealOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = "0px 0px -50px 0px", triggerOnce = false } = options
  const [isVisible, setIsVisible] = useState(false)
  const [hasBeenVisible, setHasBeenVisible] = useState(false)
  const elementRef = useRef<HTMLElement>(null)
  const { isScrollingDown } = useScrollDirection()

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting

        if (isIntersecting) {
          // Solo animar si estamos haciendo scroll hacia abajo O si ya fue visible antes
          if (isScrollingDown || hasBeenVisible) {
            setIsVisible(true)
            setHasBeenVisible(true)
          }
        } else if (!triggerOnce) {
          // Si salimos del viewport y triggerOnce es false, mantener visible si ya fue visible
          if (hasBeenVisible) {
            setIsVisible(true)
          } else {
            setIsVisible(false)
          }
        }
      },
      {
        threshold,
        rootMargin,
      },
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, isScrollingDown, hasBeenVisible])

  // Si ya fue visible una vez, mantenerlo visible independientemente del scroll
  useEffect(() => {
    if (hasBeenVisible) {
      setIsVisible(true)
    }
  }, [hasBeenVisible])

  return { ref: elementRef, isVisible, hasBeenVisible }
}
