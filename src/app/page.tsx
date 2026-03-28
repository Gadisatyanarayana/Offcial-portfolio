'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import LeetCodeStats from '@/components/LeetCodeStats'
import MacDock from '@/components/MacDock'
import SectionHeading from '@/components/SectionHeading'
import Toolbox from '@/components/Toolbox'

type AboutTab = 'about' | 'education' | 'experience'

type ProjectCard = {
  title: string
  description: string
  image: string
  primaryLabel: string
  secondaryLabel: string
}

type ExperienceCard = {
  title: string
  subtitle: string
  description: string
}

type EducationCard = {
  title: string
  subtitle: string
  meta: string
  extra?: string
}

const aboutTabs: { key: AboutTab; label: string }[] = [
  { key: 'about', label: 'About' },
  { key: 'education', label: 'Education' },
  { key: 'experience', label: 'Experience' }
]

const educationCards: EducationCard[] = [
  {
    title: 'Secondary Education (10th)',
    subtitle: 'Pratibha Vidya Niketan',
    meta: 'Samalkot · 2021',
    extra: '91.6%'
  },
  {
    title: 'Intermediate',
    subtitle: 'KSN Junior College',
    meta: 'Samalkot · 2023',
    extra: '71.6%'
  },
  {
    title: 'B.Tech – AI & DS',
    subtitle: 'KIET Group of Institutions',
    meta: 'Currently 3rd Year (Pursuing)'
  }
]

const experienceCards: ExperienceCard[] = [
  {
    title: 'Junior Full Stack Developer',
    subtitle: 'K-Hub × IIIT Hyderabad',
    description: 'Worked on real-world full stack apps, collaborating in agile teams and shipping production-ready features.'
  },
  {
    title: 'Full Stack Projects',
    subtitle: 'Next.js • TypeScript • MERN Stack',
    description: 'Built scalable UIs, optimized APIs, and owned performance budgets end-to-end across MongoDB, Express, React, and Node stacks.'
  },
  {
    title: 'DSA & Problem Solving',
    subtitle: 'LeetCode · Java · Interview Prep',
    description: 'Daily Java-focused practice on advanced algorithms to stay sharp for technical challenges.'
  }
]

const projectCards: ProjectCard[] = [
  {
    title: 'Used Car Price Prediction',
    description: 'ML-powered model to predict used car prices with real-time market analysis and accuracy.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  },
  {
    title: 'Food Calorie Calculator',
    description: 'Smart nutrition tracking app with AI-powered calorie estimation from food images.',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  },
  {
    title: 'Hindi to Santali Translator',
    description: 'Voice & text-based translation with real-time speech recognition and synthesis.',
    image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  },
  {
    title: 'Swiggy Clone',
    description: 'Full-stack food delivery platform with real-time tracking and payment integration.',
    image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  },
  {
    title: 'NextHire AI',
    description: 'Intelligent recruitment platform using AI to match candidates with perfect job fits.',
    image: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time data visualization dashboard with interactive charts and insights.',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&h=360&fit=crop',
    primaryLabel: 'View Code',
    secondaryLabel: 'See Website'
  }
]

export default function Home() {
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTab>('about')
  const [isCvDownloading, setIsCvDownloading] = useState(false)
  const [isVisible, setIsVisible] = useState({
    section1: true,
    section2: false,
    section3: false,
    section4: false,
    section5: false,
    section6: false
  })
  const [footerVisible, setFooterVisible] = useState(false)

  const section2Ref = useRef<HTMLDivElement | null>(null)
  const section3Ref = useRef<HTMLDivElement | null>(null)
  const section4Ref = useRef<HTMLDivElement | null>(null)
  const section5Ref = useRef<HTMLDivElement | null>(null)
  const section6Ref = useRef<HTMLDivElement | null>(null)

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    )

    const refs = [section2Ref, section3Ref, section4Ref, section5Ref, section6Ref]
    refs.forEach(ref => {
      if (ref.current) observer.observe(ref.current)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = section6Ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="snap-y snap-proximity md:snap-mandatory">
      {/* FIRST SECTION - Hero */}
      <section
        className="min-h-screen snap-start bg-black relative overflow-hidden text-white"
        style={{
          backgroundImage: "url('/ChatGPT Image Mar 25, 2026, 09_58_05 AM.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div id="hero" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-emerald-400 blur-[150px] opacity-40 pointer-events-none z-20" />

        <Header />

        <div className="min-h-screen flex items-center relative z-10 pt-24 pb-10 md:pt-24 box-border hero-intro">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 px-6 md:px-10 w-full items-center">
            <div className="space-y-6">
              <h2 className="text-green-400 tracking-[0.35em] text-xs uppercase">G. Satyanarayana</h2>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight heading-gradient drop-shadow-2xl">
                From Sketch to Scale — I Build the Web You Imagine
              </h1>
              <p className="text-gray-400">
                I&apos;m passionate about Data Structures & Algorithms with Java, building efficient solutions and solving complex problems with clean, optimized code.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                {['✔ MERN Stack', '✔ Next.js', '✔ DSA with Java'].map(label => (
                  <div key={label} className="px-5 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl shadow-lg backdrop-blur-md">
                    <p className="text-green-400 font-semibold">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center md:justify-end items-center relative">
              <img
                src="/pic.jpeg"
                alt="Portrait"
                className="relative z-10 w-[340px] sm:w-[400px] md:w-[460px] lg:w-[500px] max-w-full aspect-[4/5] rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] object-cover -translate-y-2 md:-translate-y-4"
                loading="eager"
                style={{ objectPosition: 'center 15%' }}
              />

              <div className="hidden sm:block absolute -left-4 md:-left-6 bottom-4 md:bottom-6 w-60 sm:w-64 md:w-72 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-md z-20">
                <h3 className="text-white text-base font-semibold">Modern Web Development</h3>
                <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                  Building scalable, high-performance applications with Next.js, React, and modern APIs.
                </p>
                <button
                  className="mt-3 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs rounded-md transition"
                  onClick={() => scrollToSection('about')}
                >
                  Explore
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION - About */}
      <section
        ref={section2Ref}
        id="section2"
        className={`min-h-screen snap-start bg-black relative overflow-hidden text-white reveal-section reveal-delay-1 ${
          isVisible.section2 ? 'is-visible' : ''
        }`}
        style={{
          backgroundImage: "url('/2nd bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div id="about" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-emerald-400 blur-[150px] opacity-40 pointer-events-none z-20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-emerald-400 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute inset-0 bg-black/50 z-5" />

        <div className="min-h-screen flex items-center relative z-10 pt-16 box-border px-6">
          <div className="max-w-5xl w-full mx-auto">
            <SectionHeading
              eyebrow="Profile"
              title="About Me"
              subtitle="A multidimensional developer blending AI-driven problem solving with polished product thinking."
            />

            <div className="flex justify-center mb-10">
              <div className="relative flex bg-[#0b0b0b] border border-gray-800 rounded-full p-1 backdrop-blur-md">
                {aboutTabs.map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveAboutTab(tab.key)}
                    className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors ${
                      activeAboutTab === tab.key ? 'text-black' : 'text-gray-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <motion.div
                  layout
                  className="absolute top-1 bottom-1 bg-emerald-400 rounded-full"
                  initial={false}
                  animate={{
                    left:
                      activeAboutTab === 'about'
                        ? '4px'
                        : activeAboutTab === 'education'
                        ? 'calc(33% - 6px)'
                        : 'calc(66% - 8px)',
                    width: '32%'
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
            </div>

            <motion.div
              key={activeAboutTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-[#050505] border border-gray-800 rounded-2xl p-8 shadow-xl"
            >
              {activeAboutTab === 'about' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold">G. Satyanarayana</h3>
                  <p className="text-gray-300 leading-relaxed">
                    I am a passionate Computer Science student specializing in Artificial Intelligence & Data Science, focused on building modern, scalable web applications.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    As a dedicated <span className="text-emerald-300 font-medium">Java programmer</span>, I maintain a strong foundation in Data Structures & Algorithms, continually sharpening my problem-solving abilities for real-world challenges.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    I craft clean UI and optimized performance with Next.js, TypeScript, and modern backend stacks.
                  </p>
                  <div className="border border-emerald-400/30 rounded-xl p-4 bg-emerald-400/5">
                    <h4 className="text-emerald-300 font-semibold">Junior Full Stack Developer</h4>
                    <p className="text-gray-400 text-sm">K-Hub × IIIT Hyderabad</p>
                    <p className="text-gray-500 text-sm mt-2">
                      Selected to build production-level applications, collaborating with teams and embracing modern development practices.
                    </p>
                  </div>
                </div>
              )}

              {activeAboutTab === 'education' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {educationCards.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`p-6 border border-gray-800 rounded-xl hover:border-emerald-400/40 transition ${
                        idx === educationCards.length - 1 ? 'md:col-span-2' : ''
                      }`}
                    >
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-gray-400">{item.subtitle}</p>
                      <p className="text-gray-500 text-sm">{item.meta}</p>
                      {item.extra && <p className="text-emerald-300 mt-2">{item.extra}</p>}
                    </div>
                  ))}
                </div>
              )}

              {activeAboutTab === 'experience' && (
                <div className="space-y-6">
                  {experienceCards.map(item => (
                    <div key={item.title} className="p-6 border border-gray-800 rounded-xl hover:border-emerald-400/40 transition">
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-gray-400">{item.subtitle}</p>
                      <p className="text-gray-500 text-sm mt-2">{item.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* THIRD SECTION - Toolbox */}
      <section
        ref={section3Ref}
        id="section3"
        className={`min-h-screen snap-start bg-black relative overflow-hidden text-white isolate reveal-section reveal-delay-2 ${
          isVisible.section3 ? 'is-visible' : ''
        }`}
        style={{
          backgroundImage: "url('/3rd bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div id="stack" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute inset-0 bg-emerald-500/18" />

        <div className="min-h-screen flex items-start relative z-10 pt-10 pb-12 box-border px-6">
          <div className="max-w-5xl w-full mx-auto flex justify-center">
            <Toolbox />
          </div>
        </div>
      </section>

      {/* FOURTH SECTION - LeetCode */}
      <section
        ref={section4Ref}
        id="section4"
        className={`min-h-screen snap-start bg-black relative overflow-hidden text-white isolate reveal-section reveal-delay-3 ${
          isVisible.section4 ? 'is-visible' : ''
        }`}
        style={{
          backgroundImage: "url('/4th bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div id="leetcode" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-emerald-400 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute inset-0 bg-black/50 z-5" />

        <div className="min-h-screen flex items-start justify-center relative z-10 pt-16 pb-12 box-border">
          <div className="text-center space-y-5 max-w-6xl px-4 w-full flex flex-col items-center">
            <SectionHeading
              eyebrow="Consistency"
              title="LeetCode Solving"
              subtitle="Daily algorithm practice that keeps my Java edge razor sharp."
            />
            <div className="w-full max-w-5xl mx-auto">
              <LeetCodeStats />
            </div>
          </div>
        </div>
      </section>

      {/* FIFTH SECTION - Projects */}
      <section
        ref={section5Ref}
        id="section5"
        className={`min-h-screen snap-start bg-black relative overflow-hidden text-white isolate reveal-section reveal-delay-4 ${
          isVisible.section5 ? 'is-visible' : ''
        }`}
        style={{
          backgroundImage: "url('/5th bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div id="projects" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w/[900px] h/[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w/[900px] h/[200px] bg-emerald-400 blur/[150px] opacity-40 pointer-events-none z-20" />
        <div className="absolute inset-0 bg-emerald-600/18 mix-blend-screen z-10" aria-hidden="true" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-green-500 blur-[150px] opacity-40 pointer-events-none z-20" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-emerald-400 blur-[150px] opacity-40 pointer-events-none z-20" />
        <div className="min-h-full flex flex-col items-center justify-start relative z-10 pt-8 pb-12 box-border">
          <div className="space-y-5 max-w-7xl px-5 w-full">
            <SectionHeading
              eyebrow="My Work"
              title="Featured Projects"
              subtitle="A mix of AI, product, and platform builds crafted for performance and polish."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projectCards.map(card => (
                <div
                  key={card.title}
                  className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:bg-white/10 active:scale-[0.99] active:shadow-xl"
                >
                  <div className="aspect-video bg-gradient-to-br from-emerald-500/30 to-green-500/30 flex items-center justify-center overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-2">{card.title}</h3>
                    <p className="text-sm text-gray-300 mb-4">{card.description}</p>
                    <div className="flex gap-3">
                      <a
                        href="#"
                        className="flex-1 px-3 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 rounded text-sm text-green-400 text-center transition-all active:scale-[0.98]"
                      >
                        {card.primaryLabel}
                      </a>
                      <a
                        href="#"
                        className="flex-1 px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 rounded text-sm text-emerald-400 text-center transition-all active:scale-[0.98]"
                      >
                        {card.secondaryLabel}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIXTH SECTION */}
      <section
        ref={section6Ref}
        id="section6"
        className={`min-h-screen snap-start bg-black relative overflow-hidden text-white isolate reveal-section reveal-delay-5 ${
          isVisible.section6 ? 'is-visible' : ''
        }`}
        style={{
          backgroundImage: "url('/6th bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div id="contact" className="absolute -top-20" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-emerald-900/55 to-black/70 z-5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[950px] h-[220px] bg-green-500/40 blur-[160px] opacity-90 pointer-events-none z-10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[950px] h-[220px] bg-emerald-400/40 blur-[160px] opacity-90 pointer-events-none z-10" />
        <div className="relative z-10 min-h-screen flex flex-col">
          <div className="w-full text-center pt-6 md:pt-8 px-4">
            <h1 className="heading-gradient text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight">
              Contact Me
            </h1>
          </div>

          <div className="flex-1 flex items-center justify-center px-6">
            <div className="max-w-5xl mx-auto w-full">
              <Hero />
              <MacDock inline />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {footerVisible && (
              <motion.footer
                key="footer"
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } }}
                exit={{ opacity: 0, y: 80, transition: { duration: 0.55, ease: 'easeIn' } }}
                className="mt-auto w-full overflow-hidden border-y border-emerald-300/30 bg-white/12 backdrop-blur-2xl shadow-[0_24px_70px_rgba(16,185,129,0.2)]"
              >
                <div className="h-[3px] w-full bg-emerald-500/20">
                  <div className="running-banner h-[3px] w-[42%] bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
                </div>

                <div className="w-full px-0 sm:px-4 py-2 md:px-10 md:py-3 flex justify-end items-center">
                  <a
                    href="/satya.pdf"
                    download
                    onClick={() => {
                      setIsCvDownloading(true)
                      window.setTimeout(() => setIsCvDownloading(false), 1700)
                    }}
                    className={`cv-download-btn text-xs px-3.5 py-1.5 min-w-[150px] text-center self-end translate-y-[50px] translate-x-1 ${isCvDownloading ? 'is-downloading' : ''} active:scale-[0.98] transition-transform duration-150`}
                  >
                    <span className="cv-btn-label">{isCvDownloading ? 'Downloading...' : 'Download CV'}</span>
                    <span className="cv-btn-progress" aria-hidden="true" />
                  </a>
                </div>

                <div className="w-full px-0 sm:px-4 md:px-10 py-8 md:py-12">
                  <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">Get In Touch</p>
                      <h3 className="mt-3 text-2xl md:text-4xl font-semibold text-white heading-static" aria-label="G. Satyanarayana">
                        <span className="typing-name">G. Satyanarayana</span>
                        <span className="inline-flex items-end gap-0.5 align-middle ml-1" aria-hidden="true">
                          <span className="typing-dot dot-1 text-emerald-300">.</span>
                          <span className="typing-dot dot-2 text-white">.</span>
                          <span className="typing-dot dot-3 text-emerald-300">.</span>
                        </span>
                      </h3>
                      <p className="mt-3 max-w-xl text-gray-200/90">
                        <span className="tagline-gradient animate-gradient-fresh">Full Stack Developer · Java Programmer</span>
                        <span className="sr-only">Full Stack Developer · Java Programmer</span>
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 text-sm md:items-end">
                      <p className="text-emerald-200/90">Available for freelance and collaboration projects</p>
                      
                      <p className="text-gray-300">© 2026 G. Satyanarayana. All rights reserved.</p>
                    </div>
                  </div>
                </div>
              </motion.footer>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}
