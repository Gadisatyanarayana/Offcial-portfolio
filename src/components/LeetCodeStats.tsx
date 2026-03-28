'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

interface LeetCodeStats {
  username: string
  realName: string
  ranking: number
  countryName: string
  currentStreak: number
  longestStreak: number
  totalSolved: number
  totalQuestions: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
  totalEasy: number
  totalMedium: number
  totalHard: number
  totalAccepted: number
  totalSubmissions: number
  acceptanceRate: number
  submissionCalendar: { [key: string]: number }
}

interface GitHubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  fork: boolean
}

interface CircleProps {
  easySolved: number
  mediumSolved: number
  hardSolved: number
  totalEasy?: number
  totalMedium?: number
  totalHard?: number
  acceptanceRate?: number
  totalSubmissions?: number
}

const DifficultyCircle: React.FC<CircleProps> = ({
  easySolved,
  mediumSolved,
  hardSolved,
  totalEasy = 1,
  totalMedium = 1,
  totalHard = 1,
  acceptanceRate,
  totalSubmissions = 0,
}) => {
  const totalSolved = easySolved + mediumSolved + hardSolved
  const displayAcceptanceRate = Number.isFinite(acceptanceRate)
    ? Number(acceptanceRate)
    : (totalSubmissions > 0 ? Number(((totalSolved / totalSubmissions) * 100).toFixed(2)) : 0)

  const radius = 54
  const stroke = 8

  const fullCircumference = 2 * Math.PI * radius

  // Each section: 50 degrees visible, 10 degree gap
  const sectionDegrees = 50
  const sectionRatio = sectionDegrees / 360
  const sectionLength = fullCircumference * sectionRatio

  // Calculate progress within each section (0-100% of that section)
  const easyProgress = Math.min(easySolved / totalEasy, 1)
  const mediumProgress = Math.min(mediumSolved / totalMedium, 1)
  const hardProgress = Math.min(hardSolved / totalHard, 1)

  const easyLen = easyProgress * sectionLength
  const mediumLen = mediumProgress * sectionLength
  const hardLen = hardProgress * sectionLength

  // Position sections at different locations:
  // Easy: left side (180 degrees)
  // Medium: top side (270 degrees)
  // Hard: right side (0 degrees)
  const easyStartDegree = 155 // 180 - 25
  const mediumStartDegree = 245 // 270 - 25
  const hardStartDegree = -25 // 0 - 25 (or 335)

  const easyOffset = -(easyStartDegree / 360) * fullCircumference
  const mediumOffset = -(mediumStartDegree / 360) * fullCircumference
  const hardOffset = -((hardStartDegree + 360) / 360) * fullCircumference

  return (
    <div className="group flex items-center gap-4 p-1 rounded-xl">
      {/* ARC */}
      <div className="relative">
        <svg width="140" height="140">
          {/* EASY SECTION - LEFT */}
          {/* Easy Background */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#1a3a1a"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${sectionLength} ${fullCircumference}`}
            strokeDashoffset={easyOffset}
            strokeLinecap="round"
          />
          {/* Easy Progress */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#22c55e"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${easyLen} ${fullCircumference}`}
            strokeDashoffset={easyOffset}
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 0 8px #22c55e80)',
            }}
          />

          {/* MEDIUM SECTION - TOP */}
          {/* Medium Background */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#3a3a1a"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${sectionLength} ${fullCircumference}`}
            strokeDashoffset={mediumOffset}
            strokeLinecap="round"
          />
          {/* Medium Progress */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#facc15"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${mediumLen} ${fullCircumference}`}
            strokeDashoffset={mediumOffset}
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 0 8px #facc1580)',
            }}
          />

          {/* HARD SECTION - RIGHT */}
          {/* Hard Background */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#3a1a1a"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${sectionLength} ${fullCircumference}`}
            strokeDashoffset={hardOffset}
            strokeLinecap="round"
          />
          {/* Hard Progress */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            stroke="#ef4444"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${hardLen} ${fullCircumference}`}
            strokeDashoffset={hardOffset}
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 0 8px #ef444480)',
            }}
          />
        </svg>

        {/* CENTER */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="group-hover:hidden">
            <p className="text-lg font-bold text-white">{totalSolved}</p>
            <p className="text-gray-400 text-xs">Solved</p>
          </div>
          <div className="hidden group-hover:block">
            <p className="text-base font-bold text-emerald-300">{displayAcceptanceRate.toFixed(2)}%</p>
            <p className="text-gray-400 text-xs">over {totalSubmissions} submissions</p>
          </div>
        </div>
      </div>

      {/* SIDE */}
      <div className="flex flex-col gap-2">
        <div className="bg-[#2a2a2a] px-2.5 py-1 rounded">
          <p className="text-green-400 text-xs">Easy</p>
          <p className="text-white font-semibold text-sm">{easySolved}/{totalEasy}</p>
        </div>

        <div className="bg-[#2a2a2a] px-2.5 py-1 rounded">
          <p className="text-yellow-400 text-xs">Med.</p>
          <p className="text-white font-semibold text-sm">{mediumSolved}/{totalMedium}</p>
        </div>

        <div className="bg-[#2a2a2a] px-2.5 py-1 rounded">
          <p className="text-red-400 text-xs">Hard</p>
          <p className="text-white font-semibold text-sm">{hardSolved}/{totalHard}</p>
        </div>
      </div>
    </div>
  )
}

export default function LeetCodeStats() {
  const [githubUsername, setGithubUsername] = useState('Gadisatyanarayana')

  const [stats, setStats] = useState<LeetCodeStats | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [reposLoading, setReposLoading] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear())
  const calendarScrollRef = useRef<HTMLDivElement | null>(null)

  const scrollCalendarBy = (distance: number) => {
    if (!calendarScrollRef.current) return
    calendarScrollRef.current.scrollBy({ left: distance, behavior: 'smooth' })
  }

  const availableYears = useMemo(() => {
    if (!stats) return [new Date().getFullYear()]

    const years = new Set<number>()
    Object.keys(stats.submissionCalendar).forEach((dateKey) => {
      const parsedYear = Number(dateKey.slice(0, 4))
      if (!Number.isNaN(parsedYear)) years.add(parsedYear)
    })

    if (years.size === 0) years.add(new Date().getFullYear())
    return Array.from(years).sort((a, b) => b - a)
  }, [stats])

  useEffect(() => {
    if (availableYears.length > 0 && !availableYears.includes(selectedYear)) {
      setSelectedYear(availableYears[0])
    }
  }, [availableYears, selectedYear])

  const monthlyCalendar = useMemo(() => {
    if (!stats) return []

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    const months = []

    for (let month = 0; month < 12; month++) {
      const daysInMonth = new Date(selectedYear, month + 1, 0).getDate()
      const monthDays = []

      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(selectedYear, month, day)
        const dateStr = date.toISOString().split('T')[0]
        const count = stats.submissionCalendar[dateStr] || 0
        monthDays.push({
          date: dateStr,
          day,
          count,
          dayOfWeek: date.getDay(),
        })
      }

      months.push({
        month: monthNames[month],
        days: monthDays,
        monthNumber: month + 1,
      })
    }

    return months
  }, [stats, selectedYear])

  useEffect(() => {
    const fetchLeetCodeStats = async () => {
      try {
        const response = await fetch('/api/leetcode', { cache: 'no-store' })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to fetch LeetCode stats')
        }

        const data = await response.json()
        setStats(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load LeetCode stats')
        setStats(null)
      } finally {
        setLoading(false)
      }
    }

    fetchLeetCodeStats()
  }, [])

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('/api/github-repos', { cache: 'no-store' })

        if (!response.ok) throw new Error('Failed to fetch repositories')

        const data = await response.json()
        const fetchedRepos: GitHubRepo[] = Array.isArray(data?.repos) ? data.repos : []
        const fetchedUsername = typeof data?.username === 'string' ? data.username : 'Gadisatyanarayana'

        setGithubUsername(fetchedUsername)

        const filtered = fetchedRepos
          .filter((repo) => !repo.fork)
          .slice(0, 5)

        setRepos(filtered)
      } catch {
        setRepos([])
      } finally {
        setReposLoading(false)
      }
    }

    fetchRepos()
  }, [])

  if (loading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg">
        <div className="text-center text-gray-400">Loading LeetCode profile...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <a
            href="https://leetcode.com/u/satyanarayanag/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-emerald-500/20 border border-emerald-500 text-emerald-300 rounded-lg font-semibold active:scale-[0.98] transition"
          >
            View on LeetCode
          </a>
        </div>
      </div>
    )
  }

  if (!stats) return null

  const solvedCoverage = stats.totalQuestions > 0
    ? ((stats.totalSolved / stats.totalQuestions) * 100).toFixed(1)
    : '0'

  const calendarSubmissionFallback = Object.values(stats.submissionCalendar).reduce(
    (sum, count) => sum + count,
    0
  )

  const displayTotalSubmissions = stats.totalSubmissions > 0
    ? stats.totalSubmissions
    : calendarSubmissionFallback

  const displayAcceptanceRate = stats.acceptanceRate > 0
    ? stats.acceptanceRate
    : (displayTotalSubmissions > 0
      ? Number(((stats.totalSolved / displayTotalSubmissions) * 100).toFixed(2))
      : 0)

  const selectedYearSubmissions = monthlyCalendar.reduce(
    (sum, month) => sum + month.days.reduce((daySum, d) => daySum + d.count, 0),
    0
  )

  const visibleRepos = repos.slice(0, 2)
  const extraRepos = repos.slice(2)

  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-full max-w-5xl px-3">
        <div className="flex flex-col gap-4">
          <div className="rounded-xl p-4 border border-slate-700/80 bg-slate-900/60 active:scale-[0.995] active:shadow-lg transition-transform duration-200">
            <div className="flex items-start justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-2">
                  <h2 className="text-2xl font-black text-white tracking-tight">{stats.username}</h2>
                  <span className="text-sm text-emerald-300/70 font-light">Competitive Programmer</span>
                </div>
                <p className="text-sm text-gray-400 font-light">
                  {stats.realName} • <span className="text-emerald-300 font-semibold">Rank #{stats.ranking?.toLocaleString()}</span> Worldwide
                </p>
              </div>

              <div className="flex gap-8">
                <div className="text-right border-l border-slate-700 pl-6">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Total Solved</p>
                  <p className="text-2xl font-black text-emerald-300">{stats.totalSolved}</p>
                  <p className="text-xs text-gray-500 mt-1">{solvedCoverage}% Platform Coverage</p>
                </div>
                <div className="text-right border-l border-slate-700 pl-6">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Current Streak</p>
                  <p className="text-3xl font-black text-amber-300">{stats.currentStreak}</p>
                  <p className="text-sm text-gray-400 mt-1 font-medium">Consecutive Days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl p-3 border border-slate-700/80 bg-slate-900/60 h-72 overflow-visible active:scale-[0.995] active:shadow-lg transition-transform duration-200">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Problem Solving Progress</p>
                <div className="flex items-center justify-center">
                  <DifficultyCircle
                    easySolved={stats.easySolved}
                    mediumSolved={stats.mediumSolved}
                    hardSolved={stats.hardSolved}
                    totalEasy={stats.totalEasy}
                    totalMedium={stats.totalMedium}
                    totalHard={stats.totalHard}
                    acceptanceRate={displayAcceptanceRate}
                    totalSubmissions={displayTotalSubmissions}
                  />
                </div>
              </div>

              <div className="rounded-xl p-3 border border-slate-700/80 bg-slate-900/60 h-72 overflow-hidden flex flex-col active:scale-[0.995] active:shadow-lg transition-transform duration-200">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">GitHub Repositories</p>
                <div
                  className="repos-scroll space-y-1.5 overflow-y-auto pr-1 min-h-0 flex-1"
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#334155 #0f172a',
                  }}
                >
                  {reposLoading && (
                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-700/50 text-xs text-gray-400">
                      Loading repositories...
                    </div>
                  )}

                  {!reposLoading && repos.length === 0 && (
                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-700/50 text-xs text-gray-400">
                      No repositories available right now.
                    </div>
                  )}

                  {visibleRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-2 rounded-lg bg-slate-950/40 border border-slate-700/50 hover:border-emerald-400/60 hover:bg-slate-900/70 transition active:scale-[0.985]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-emerald-300 truncate">{repo.name}</p>
                        <p className="text-xs text-gray-400">★ {repo.stargazers_count}</p>
                      </div>
                      {repo.description && (
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                          {repo.description}
                        </p>
                      )}
                      <p className="text-xs text-cyan-300 mt-1">{repo.language || 'Unknown'}</p>
                    </a>
                  ))}

                  {extraRepos.length > 0 && (
                    <details className="rounded-lg bg-slate-950/40 border border-slate-700/50 p-2">
                      <summary className="cursor-pointer text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition">
                        More repositories ({extraRepos.length})
                      </summary>
                      <div className="mt-2 space-y-2">
                        {extraRepos.map((repo) => (
                          <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-xs text-gray-300 hover:text-emerald-300 transition truncate"
                            title={repo.name}
                          >
                            {repo.name}
                          </a>
                        ))}
                      </div>
                    </details>
                  )}

                  <a
                    href={`https://github.com/${githubUsername}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-xs text-emerald-300 hover:underline active:scale-[0.98] transition"
                  >
                    View all repositories →
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-4 border border-slate-700/80 bg-slate-900/60 active:scale-[0.995] active:shadow-lg transition-transform duration-200">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{selectedYear} Contribution Calendar</p>
                  <p className="text-sm text-gray-300 mt-1">
                    <span className="text-emerald-300 font-semibold">{selectedYearSubmissions}</span> submissions throughout the year
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCalendarBy(-320)}
                    aria-label="Scroll calendar left"
                    className="w-7 h-7 rounded-md border border-slate-600 bg-slate-950/70 text-emerald-300 hover:bg-slate-800/80 transition active:scale-95"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCalendarBy(320)}
                    aria-label="Scroll calendar right"
                    className="w-7 h-7 rounded-md border border-slate-600 bg-slate-950/70 text-emerald-300 hover:bg-slate-800/80 transition active:scale-95"
                  >
                    →
                  </button>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className="rounded-md border border-slate-600 bg-slate-950/70 px-2 py-1 text-xs text-emerald-300 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                  >
                    {availableYears.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                ref={calendarScrollRef}
                className="overflow-x-auto overflow-y-hidden pb-4 scrollbar-hide touch-pan-x scroll-smooth snap-x snap-mandatory"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                <style>{`
                  .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                  }

                  .repos-scroll::-webkit-scrollbar {
                    width: 8px;
                  }

                  .repos-scroll::-webkit-scrollbar-track {
                    background: #0f172a;
                    border-radius: 9999px;
                  }

                  .repos-scroll::-webkit-scrollbar-thumb {
                    background: #334155;
                    border-radius: 9999px;
                  }

                  .repos-scroll::-webkit-scrollbar-thumb:hover {
                    background: #475569;
                  }
                `}</style>
                <div className="flex gap-4 min-w-max pr-4">
                  {monthlyCalendar.map((month) => (
                    <div key={month.month} className="shrink-0 snap-start">
                      <p className="text-sm font-bold text-emerald-300 text-center mb-3">{month.month}</p>
                      <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' }}>
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                          <div key={`day-${idx}`} className="w-5 h-5 text-center text-[9px] text-gray-600 font-semibold flex items-center justify-center">
                            {day}
                          </div>
                        ))}

                        {month.days[0] && Array.from({ length: month.days[0].dayOfWeek }).map((_, idx) => (
                          <div key={`empty-${idx}`} className="w-5 h-5"></div>
                        ))}

                        {month.days.map((day) => (
                          <div
                            key={day.date}
                            className={`w-5 h-5 rounded-full border border-black/20 transition-all hover:scale-105 hover:brightness-110 ${
                              day.count === 0
                                ? 'bg-[#161b22]'
                                : day.count < 3
                                ? 'bg-[#0e4429]'
                                : day.count < 6
                                ? 'bg-[#006d32]'
                                : day.count < 10
                                ? 'bg-[#26a641]'
                                : 'bg-[#39d353]'
                            }`}
                            title={`${day.date}: ${day.count} submissions`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
