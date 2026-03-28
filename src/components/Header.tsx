'use client'

import { useEffect, useRef, useState } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isNavHidden, setIsNavHidden] = useState(false)
  const [isBeyondHero, setIsBeyondHero] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const idleTimerRef = useRef<number | null>(null)

  const navItems = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#stack', label: 'Stack' },
    { href: '#leetcode', label: 'LeetCode' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ] as const

  const handleLogoClick = () => {
    const heroAnchor = document.getElementById('hero')
    if (heroAnchor) {
      heroAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeMobileMenu = () => setIsMobileOpen(false)

  useEffect(() => {
    const updateIsMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    updateIsMobile()
    window.addEventListener('resize', updateIsMobile)
    return () => window.removeEventListener('resize', updateIsMobile)
  }, [])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleScrollPosition = () => {
      const heroThreshold = window.innerHeight * 0.6
      setIsBeyondHero(window.scrollY > heroThreshold)
    }

    handleScrollPosition()
    window.addEventListener('scroll', handleScrollPosition)
    return () => window.removeEventListener('scroll', handleScrollPosition)
  }, [])

  useEffect(() => {
    const hideNav = () => setIsNavHidden(true)
    const showNav = () => setIsNavHidden(false)

    const scheduleIdleHide = () => {
      showNav()
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current)
      }
      if (!isBeyondHero || isMobile) {
        return
      }
      idleTimerRef.current = window.setTimeout(() => {
        hideNav()
      }, 1200)
    }

    scheduleIdleHide()
    const moveHandler = () => scheduleIdleHide()
    const scrollHandler = () => scheduleIdleHide()
    window.addEventListener('mousemove', moveHandler)
    window.addEventListener('scroll', scrollHandler)

    return () => {
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current)
      }
      window.removeEventListener('mousemove', moveHandler)
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [isBeyondHero, isMobile])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav 
        ref={navRef}
        className={`w-full px-8 h-[70px] flex items-center justify-between transition-all duration-300 ${
          isNavHidden
            ? 'opacity-0 pointer-events-none -translate-y-5'
            : 'opacity-100 translate-y-0'
        } ${
          isScrolled
            ? 'bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg shadow-black/30'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Branding - Left side */}
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Go to top"
          className={`flex items-center gap-4 transition-all duration-300 ${
            isScrolled ? 'ml-6 transform-gpu scale-90' : 'ml-28'
          } bg-transparent border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 rounded-xl`}
        >
          <img
            src="/logo.png"
            alt="Logo"
            className="w-20 h-20 rounded-xl object-cover shadow-lg shadow-black/40"
          />

          <div
            className={`header-name-block flex flex-col leading-tight overflow-hidden transition-all duration-300 ${
              isScrolled
                ? 'max-w-xs opacity-100 translate-x-0 header-name-block--active'
                : 'max-w-0 opacity-0 -translate-x-2 pointer-events-none'
            }`}
          >
            <span className="header-name-text text-lg font-semibold tracking-wide text-emerald-300 uppercase">
              G. Satyanarayana
            </span>
            <span className="header-name-subtext text-sm text-emerald-200">
              Full Stack Developer · Java Programmer
            </span>
          </div>
        </button>

        {/* Menu Links - Center */}
        <ul className="hidden md:flex items-center gap-3">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className="app-link group relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white shadow-md shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-[1px] hover:bg-white/10 hover:border-emerald-300/60 hover:shadow-[0_12px_38px_rgba(16,185,129,0.35)] active:scale-[0.98]"
                onClick={closeMobileMenu}
              >
                <span className="h-1 w-1 rounded-full bg-emerald-300/60 group-hover:bg-emerald-300" />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button - Right side (visible on all viewports) */}
        <div className="flex items-center gap-3">
          <a
            href="/satya.pdf"
            download
            className="relative inline-flex items-center gap-2 px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm rounded-full font-semibold text-emerald-50 bg-gradient-to-r from-emerald-500 to-green-400 shadow-[0_8px_30px_rgba(16,185,129,0.35)] border border-emerald-300/50 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span className="h-2 w-2 rounded-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.7)]" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-emerald-200/50 transition"
            onClick={() => setIsMobileOpen(prev => !prev)}
            aria-expanded={isMobileOpen}
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Open menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-white transition ${isMobileOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-white transition ${isMobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-white transition ${isMobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {isMobileOpen && (
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={closeMobileMenu}
          />
          <div className="fixed top-[76px] right-4 left-4 z-50 rounded-2xl border border-white/10 bg-[#0b0b0b]/90 backdrop-blur-xl shadow-2xl shadow-emerald-500/10 p-5 space-y-3 transition-all duration-300 ease-out drop-shadow-xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                aria-label="Close menu"
                className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-white/8 border border-white/15 text-white hover:bg-white/12 hover:border-emerald-300/50 active:scale-[0.97] transition"
                onClick={closeMobileMenu}
              >
                <span className="sr-only">Close</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {navItems.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMobileMenu}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-white bg-white/5 border border-white/10 hover:border-emerald-300/60 hover:bg-white/10 transition-transform transition-colors duration-200 active:scale-[0.97] hover:-translate-y-[1px]"
                  >
                    <span>{item.label}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-300/70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
