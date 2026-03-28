"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE_SELECTOR = "a, button, [role=\"button\"], input, textarea, select, .cursor-hover"

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!supportsFinePointer) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...cursor }
    let rafId: number | null = null
    let isVisible = false
    let isInteractive = false

    const showCursor = () => {
      if (isVisible) return
      dot.classList.add("cursor-visible")
      ring.classList.add("cursor-visible")
      isVisible = true
    }

    const hideCursor = () => {
      if (!isVisible) return
      dot.classList.remove("cursor-visible")
      ring.classList.remove("cursor-visible")
      isVisible = false
    }

    const updateInteractiveState = (interactive: boolean) => {
      if (interactive === isInteractive) return
      isInteractive = interactive
      dot.classList.toggle("cursor-dot--interactive", interactive)
      ring.classList.toggle("cursor-ring--interactive", interactive)
    }

    const handleMove = (event: MouseEvent) => {
      cursor.x = event.clientX
      cursor.y = event.clientY

      dot.style.left = `${cursor.x}px`
      dot.style.top = `${cursor.y}px`
      showCursor()

      const target = event.target as HTMLElement | null
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR))
      updateInteractiveState(interactive)
    }

    const handleDown = () => {
      dot.classList.add("cursor-dot--active")
      ring.classList.add("cursor-ring--active")
    }

    const handleUp = () => {
      dot.classList.remove("cursor-dot--active")
      ring.classList.remove("cursor-ring--active")
    }

    const animateRing = () => {
      ringPos.x += (cursor.x - ringPos.x) * 0.15
      ringPos.y += (cursor.y - ringPos.y) * 0.15
      ring.style.left = `${ringPos.x}px`
      ring.style.top = `${ringPos.y}px`
      rafId = requestAnimationFrame(animateRing)
    }

    const handleLeave = () => {
      hideCursor()
    }

    document.addEventListener("mousemove", handleMove)
    document.addEventListener("mousedown", handleDown)
    document.addEventListener("mouseup", handleUp)
    document.addEventListener("mouseenter", showCursor)
    document.addEventListener("mouseleave", handleLeave)
    rafId = requestAnimationFrame(animateRing)

    return () => {
      document.removeEventListener("mousemove", handleMove)
      document.removeEventListener("mousedown", handleDown)
      document.removeEventListener("mouseup", handleUp)
      document.removeEventListener("mouseenter", showCursor)
      document.removeEventListener("mouseleave", handleLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden />
    </>
  )
}

export default CustomCursor
