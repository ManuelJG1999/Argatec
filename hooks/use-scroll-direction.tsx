"use client"

import { useEffect, useState, useRef } from "react"

interface UseScrollDirectionOptions {
  threshold?: number
}

export function useScrollDirection(options: UseScrollDirectionOptions = {}) {
  const { threshold = 10 } = options
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | null>(null)
  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    const updateScrollDirection = () => {
      const scrollY = window.scrollY

      if (Math.abs(scrollY - lastScrollY.current) < threshold) {
        ticking.current = false
        return
      }

      const direction = scrollY > lastScrollY.current ? "down" : "up"
      setScrollDirection(direction)
      setIsScrollingDown(direction === "down")
      lastScrollY.current = scrollY > 0 ? scrollY : 0
      ticking.current = false
    }

    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(updateScrollDirection)
        ticking.current = true
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return { scrollDirection, isScrollingDown }
}
