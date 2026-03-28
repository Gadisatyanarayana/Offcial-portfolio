'use client'

import { SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiExpress, SiNodedotjs, SiMongodb, SiPostgresql, SiTailwindcss, SiGit, SiGithub, SiVercel, SiFigma, SiRedux, SiHtml5, SiCss, SiMongoose, SiSupabase, SiVsco, SiMysql } from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'

export default function Toolbox() {
  const [activeCategory, setActiveCategory] = useState<'Programming' | 'Frontend' | 'Backend & Ops'>('Programming')
  const [highlightStyle, setHighlightStyle] = useState<{ width: number; left: number }>({ width: 0, left: 0 })
  const barRef = useRef<HTMLDivElement | null>(null)
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])

  const skills = [
    { name: "JavaScript", icon: SiJavascript, color: "#f7df1e", category: 'Programming' as const },
    { name: "TypeScript", icon: SiTypescript, color: "#3178c6", category: 'Programming' as const },
    { name: "Java OOP", icon: FaJava, color: "#0074e4", category: 'Programming' as const },
    { name: "Java Algorithms", icon: FaJava, color: "#c41e3a", category: 'Programming' as const },
    { name: "DSA with Java", icon: FaJava, color: "#ff9800", category: 'Programming' as const },

    { name: "React", icon: SiReact, color: "#61dafb", category: 'Frontend' as const },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", category: 'Frontend' as const },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4", category: 'Frontend' as const },
    { name: "Redux", icon: SiRedux, color: "#764abc", category: 'Frontend' as const },
    { name: "HTML5", icon: SiHtml5, color: "#e34c26", category: 'Frontend' as const },
    { name: "CSS3", icon: SiCss, color: "#1572b6", category: 'Frontend' as const },

    { name: "Node.js", icon: SiNodedotjs, color: "#68a063", category: 'Backend & Ops' as const },
    { name: "Express.js", icon: SiExpress, color: "#ffffff", category: 'Backend & Ops' as const },
    { name: "MongoDB", icon: SiMongodb, color: "#13aa52", category: 'Backend & Ops' as const },
    { name: "Mongoose", icon: SiMongoose, color: "#800000", category: 'Backend & Ops' as const },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", category: 'Backend & Ops' as const },
    { name: "MySQL", icon: SiMysql, color: "#cc2927", category: 'Backend & Ops' as const },
    { name: "Supabase", icon: SiSupabase, color: "#3ecf8e", category: 'Backend & Ops' as const },
    { name: "Git", icon: SiGit, color: "#f1502f", category: 'Backend & Ops' as const },
    { name: "GitHub", icon: SiGithub, color: "#ffffff", category: 'Backend & Ops' as const },
    { name: "Vercel", icon: SiVercel, color: "#ffffff", category: 'Backend & Ops' as const },
    { name: "VS Code", icon: SiVsco, color: "#0098ff", category: 'Backend & Ops' as const },
    { name: "Figma", icon: SiFigma, color: "#f24e1e", category: 'Backend & Ops' as const }
  ];

  const categories: Array<typeof activeCategory> = ['Programming', 'Frontend', 'Backend & Ops']

  const filteredSkills = useMemo(() => {
    return skills.filter(s => s.category === activeCategory);
  }, [activeCategory, skills]);

  const displayedSkills = filteredSkills;

  useLayoutEffect(() => {
    let frame: number | null = null

    const measure = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const bar = barRef.current
        const btn = buttonRefs.current[categories.indexOf(activeCategory)]
        if (!bar || !btn) return
        const barRect = bar.getBoundingClientRect()
        const btnRect = btn.getBoundingClientRect()
        const next = { width: btnRect.width, left: btnRect.left - barRect.left }
        setHighlightStyle(prev => (prev.width === next.width && prev.left === next.left ? prev : next))
      })
    }

    measure()

    const observer = new ResizeObserver(measure)
    if (barRef.current) observer.observe(barRef.current)
    buttonRefs.current.forEach(btn => btn && observer.observe(btn))

    return () => {
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [activeCategory])

  return (
    <section className="relative isolate w-full h-full text-white overflow-hidden">

      {/* Content */}
      <div className="relative z-20 w-full h-full flex flex-col">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10 flex flex-col h-full">
          
          {/* Header */}
          <div className="text-center mb-6 space-y-2">
            <p className="text-green-300 text-xs font-bold tracking-widest uppercase">✨ Technical Skills</p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black heading-gradient drop-shadow-lg">
              My Tech Stack
            </h1>
            <p className="text-gray-200 text-sm sm:text-base mt-1 sm:mt-2">Tap or hover any skill to see it rotate • Tools I ship with</p>
          </div>

          {/* Category Filters */}
          <div className="mb-6 flex justify-center">
            <div
              ref={barRef}
              className="relative inline-flex items-center rounded-full bg-white/5 border border-white/15 px-3 py-2 overflow-hidden shadow-[0_10px_30px_rgba(16,185,129,0.15)] gap-3 min-w-[360px]"
            >
              <div
                className="absolute top-1 bottom-1 rounded-full bg-emerald-300/25 backdrop-blur-md transition-[transform,width] duration-300 ease-out"
                style={{ width: `${highlightStyle.width}px`, transform: `translateX(${highlightStyle.left}px)` }}
                aria-hidden
              />
              {categories.map((cat, idx) => (
                <button
                  key={cat}
                  ref={el => (buttonRefs.current[idx] = el)}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative z-10 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
                    activeCategory === cat
                      ? 'text-white'
                      : 'text-emerald-100/80 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="flex-1 overflow-hidden">
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 h-full content-start">
              {displayedSkills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={index}
                    className="group flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:border-emerald-300 hover:bg-white/15 transition-all duration-300 shadow-[0_10px_40px_rgba(16,185,129,0.15)] active:scale-[0.97] active:shadow-[0_6px_26px_rgba(16,185,129,0.18)]"
                    style={{ height: '104px' }}
                  >
                    {/* Icon with rotation - Official tech icon */}
                    <div 
                      className="text-3xl sm:text-4xl mb-1.5 sm:mb-2 inline-block hover:scale-125 hover:drop-shadow-[0_0_20px_rgba(34,197,94,0.8)] transition-all duration-300"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transition = 'transform 0.45s cubic-bezier(0.68, -0.55, 0.265, 1.55), filter 0.45s ease';
                        e.currentTarget.style.transform = 'rotateY(360deg) scale(1.25)';
                        e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(34, 197, 94, 0.8))';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'rotateY(0deg) scale(1)';
                        e.currentTarget.style.filter = 'drop-shadow(0 0 0px)';
                      }}>
                      <IconComponent style={{ color: skill.color, fontSize: '2.5rem' }} />
                    </div>
                    
                    {/* Name */}
                    <p className="text-[11px] sm:text-xs font-bold text-green-200 text-center group-hover:text-green-100">
                      {skill.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}



