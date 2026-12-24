import { createFileRoute, Link } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'

import { useRuntimeConfigStore } from '@/stores/useRuntimeConfigStore'

import landingCss from '@/styles/landing.css?url'

interface GlyphToken {
  char: string
  tone: 'blue' | 'dot' | 'ink'
}

const INTRO_FRAMES: { mode: 'count' | 'domain'; tokens: GlyphToken[] }[] = [
  {
    mode: 'count',
    tokens: [
      { char: '0', tone: 'blue' },
      { char: '9', tone: 'blue' },
      { char: ',', tone: 'dot' },
      { char: '9', tone: 'blue' },
      { char: '9', tone: 'blue' },
      { char: '8', tone: 'blue' },
    ],
  },
  {
    mode: 'count',
    tokens: [
      { char: '0', tone: 'blue' },
      { char: '9', tone: 'blue' },
      { char: ',', tone: 'dot' },
      { char: '9', tone: 'blue' },
      { char: '9', tone: 'blue' },
      { char: '9', tone: 'blue' },
    ],
  },
  {
    mode: 'count',
    tokens: [
      { char: '1', tone: 'blue' },
      { char: '0', tone: 'blue' },
      { char: ',', tone: 'dot' },
      { char: '0', tone: 'blue' },
      { char: '0', tone: 'blue' },
      { char: '0', tone: 'blue' },
    ],
  },
  {
    mode: 'domain',
    tokens: [
      { char: '1', tone: 'blue' },
      { char: '0', tone: 'blue' },
      { char: 'k', tone: 'blue' },
      { char: '.', tone: 'dot' },
      { char: 'r', tone: 'ink' },
      { char: 'e', tone: 'ink' },
      { char: 'n', tone: 'ink' },
    ],
  },
]

const TEN_K_TOKENS = INTRO_FRAMES[2]!.tokens
const DOMAIN_TOKENS = INTRO_FRAMES[3]!.tokens
const CURRENT_YEAR = new Date().getFullYear()

export const Route = createFileRoute('/')({
  ssr: true,
  head: () => ({
    meta: [
      { title: '10k.ren — Tenth0usand' },
      {
        name: 'description',
        content: '10k.ren · Tenth0usand 的个人数字空间与常用入口（Blog / Steam / Mail）',
      },
      { property: 'og:title', content: '10k.ren — Tenth0usand' },
      {
        property: 'og:description',
        content: '10k.ren · Tenth0usand 的个人数字空间与常用入口',
      },
      { property: 'og:type', content: 'website' },
      { name: 'theme-color', content: '#F3F6FE' },
    ],
    links: [
      { rel: 'stylesheet', href: landingCss },
      { rel: 'canonical', href: 'https://10k.ren/' },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  const homeURL = useRuntimeConfigStore((state) => state.config.homeURL)

  const [activeTokens, setActiveTokens] = useState<GlyphToken[]>(DOMAIN_TOKENS)
  const [displayMode, setDisplayMode] = useState<'domain' | 'count'>('domain')
  const [isSettled, setIsSettled] = useState(true)
  const [domainCopied, setDomainCopied] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [navNoteExpanded, setNavNoteExpanded] = useState(false)
  const [navStatusText, setNavStatusText] = useState('个人聚合站点，筹备上线中')
  const [liveAnnouncement, setLiveAnnouncement] = useState('')

  const timersRef = useRef<number[]>([])
  const autoRevertTimerRef = useRef<number | null>(null)

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }, [])

  const setWordmark = useCallback((mode: 'domain' | 'count', tokens: GlyphToken[]) => {
    setDisplayMode(mode)
    setActiveTokens(tokens)
  }, [])

  // Client-side SPA navigation back to `/` bypasses the Worker redirect check;
  // honor SINK_HOME_URL / NUXT_PUBLIC_HOME_URL once runtime config is loaded.
  useEffect(() => {
    if (homeURL && typeof window !== 'undefined') window.location.assign(homeURL)
  }, [homeURL])

  useEffect(() => {
    const timers = timersRef.current
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return undefined

    scheduleTimer(() => {
      setIsSettled(false)
      setWordmark(INTRO_FRAMES[0]!.mode, INTRO_FRAMES[0]!.tokens)
    }, 0)

    scheduleTimer(() => {
      setWordmark(INTRO_FRAMES[1]!.mode, INTRO_FRAMES[1]!.tokens)
    }, 320)

    scheduleTimer(() => {
      setWordmark(INTRO_FRAMES[2]!.mode, INTRO_FRAMES[2]!.tokens)
    }, 660)

    scheduleTimer(() => {
      setWordmark(INTRO_FRAMES[3]!.mode, INTRO_FRAMES[3]!.tokens)
      setIsSettled(true)
    }, 1080)

    return () => {
      for (const id of timers) window.clearTimeout(id)
      timers.length = 0
      if (autoRevertTimerRef.current !== null) {
        window.clearTimeout(autoRevertTimerRef.current)
        autoRevertTimerRef.current = null
      }
    }
  }, [scheduleTimer, setWordmark])

  const toggleWordmark = () => {
    if (!isSettled) return

    if (autoRevertTimerRef.current !== null) {
      window.clearTimeout(autoRevertTimerRef.current)
      autoRevertTimerRef.current = null
    }

    if (displayMode === 'domain') {
      setWordmark('count', TEN_K_TOKENS)
      setLiveAnnouncement('已轻触切换为 10,000，3 秒后将自动回落至 10k.ren')
      autoRevertTimerRef.current = window.setTimeout(() => {
        setWordmark('domain', DOMAIN_TOKENS)
        autoRevertTimerRef.current = null
      }, 3000)
    } else {
      setWordmark('domain', DOMAIN_TOKENS)
      setLiveAnnouncement('已切回 10k.ren')
    }
  }

  const handleNavWipClick = () => {
    setNavNoteExpanded(true)
    setNavStatusText('导航页正在编排中，敬请期待')
    setLiveAnnouncement('10k 导航页正在编排中，敬请期待')
    scheduleTimer(() => {
      setNavNoteExpanded(false)
    }, 500)
  }

  const copyDomain = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard)
        await navigator.clipboard.writeText('https://10k.ren')
      setDomainCopied(true)
      setLiveAnnouncement('已复制域名 https://10k.ren')
      scheduleTimer(() => {
        setDomainCopied(false)
      }, 2000)
    } catch {
      setLiveAnnouncement('当前环境不支持自动复制，请手动复制 https://10k.ren')
    }
  }

  const copyEmail = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard)
        await navigator.clipboard.writeText('mail@10k.ren')
      setEmailCopied(true)
      setLiveAnnouncement('已复制邮箱 mail@10k.ren')
      scheduleTimer(() => {
        setEmailCopied(false)
      }, 2000)
    } catch {
      setLiveAnnouncement('当前环境不支持自动复制，请手动复制 mail@10k.ren')
    }
  }

  return (
    <div className="portal-root">
      {/* Whisper-soft DeepSeek-inspired atmospheric mist & silk ribbon backdrop */}
      <div className="atmosphere-layer" aria-hidden="true">
        <div className="mist-orb mist-orb-primary" />
        <div className="mist-orb mist-orb-secondary" />
        <svg
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="silk-ribbons"
        >
          <defs>
            <linearGradient
              id="ribbonGradA"
              x1="40"
              y1="220"
              x2="1160"
              y2="170"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4D6BFE" stopOpacity="0" />
              <stop offset="22%" stopColor="#4D6BFE" stopOpacity="0.46" />
              <stop offset="56%" stopColor="#6B93FF" stopOpacity="0.54" />
              <stop offset="82%" stopColor="#96B9FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C6DBFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="ribbonGradB"
              x1="80"
              y1="280"
              x2="1120"
              y2="120"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7BA4FF" stopOpacity="0" />
              <stop offset="28%" stopColor="#4D6BFE" stopOpacity="0.3" />
              <stop offset="68%" stopColor="#5D7CFE" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#C2D6FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="ribbonFillPrimary"
              x1="140"
              y1="100"
              x2="1060"
              y2="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4D6BFE" stopOpacity="0" />
              <stop offset="35%" stopColor="#4D6BFE" stopOpacity="0.11" />
              <stop offset="68%" stopColor="#7BA4FF" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#C2D6FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="ribbonFillSecondary"
              x1="180"
              y1="290"
              x2="1020"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7BA4FF" stopOpacity="0" />
              <stop offset="48%" stopColor="#5D7CFE" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#C2D6FF" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M-60 250 C 180 110, 420 335, 665 196 C 870 80, 1030 272, 1260 158 L 1260 232 C 1025 322, 845 148, 650 248 C 405 374, 185 180, -60 295 Z"
            fill="url(#ribbonFillPrimary)"
            className="ribbon-drift-slow"
          />
          <path
            d="M-40 288 C 235 348, 455 112, 695 222 C 895 312, 1065 142, 1240 205 L 1240 245 C 1065 186, 890 342, 690 258 C 455 156, 235 374, -40 318 Z"
            fill="url(#ribbonFillSecondary)"
            className="ribbon-drift-b"
          />
          <path
            d="M-60 254 C 185 106, 415 338, 660 198 C 865 82, 1030 264, 1260 154"
            stroke="url(#ribbonGradA)"
            strokeWidth="2"
            strokeLinecap="round"
            className="ribbon-drift-a"
          />
          <path
            d="M-30 286 C 240 350, 455 116, 695 218 C 900 306, 1065 145, 1235 208"
            stroke="url(#ribbonGradB)"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="ribbon-drift-b"
          />
          <path
            d="M20 162 C 280 252, 495 88, 765 174 C 955 234, 1090 112, 1230 144"
            stroke="url(#ribbonGradB)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeDasharray="4 7"
            className="ribbon-drift-slow"
          />
        </svg>
      </div>

      <span className="sr-only" aria-live="polite">
        {liveAnnouncement}
      </span>

      <div className="portal-shell">
        {/* Minimal Top Bar */}
        <header className="portal-header">
          <button
            type="button"
            className="brand-copy-btn"
            title="点击复制域名 https://10k.ren"
            onClick={() => void copyDomain()}
          >
            <svg viewBox="0 0 24 24" className="brand-mark" fill="none" aria-hidden="true">
              <path
                d="M3.5 14.5C6.5 8.5 10.2 8.5 12.2 12.2C14.2 15.8 17.6 15.2 20.5 9.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <circle cx="19.5" cy="9.5" r="1.8" fill="currentColor" />
            </svg>
            <span className="brand-name">10k.ren</span>
            <span className={`brand-copy-tag${domainCopied ? ' is-copied' : ''}`}>
              {domainCopied ? '已复制 ✓' : '复制域名'}
            </span>
          </button>

          <div className={`owner-status${displayMode === 'count' ? ' is-count-active' : ''}`}>
            <span className="owner-label">Tenth0usand</span>
          </div>
        </header>

        {/* Weightless Flowing Hero Stage */}
        <main className="portal-main">
          <section className="hero-stage" aria-label="10k.ren 动态域名标识">
            <button
              type="button"
              className="hero-wordmark-trigger"
              aria-label={
                displayMode === 'domain'
                  ? '当前域名 10k.ren，点击临时切换为 10,000'
                  : '当前显示 10,000，点击恢复 10k.ren'
              }
              onClick={toggleWordmark}
            >
              <span
                className={`hero-ambient-ring${displayMode === 'count' ? ' is-pulse' : ''}`}
                aria-hidden="true"
              />
              <span className={`hero-wordmark${displayMode === 'count' ? ' is-count-mode' : ''}`}>
                {activeTokens.map((token, idx) => (
                  <span
                    key={`${idx}-${token.char}-${displayMode}`}
                    className={`glyph-flow glyph-${token.tone}`}
                    style={{ animationDelay: `${idx * 18}ms` }}
                  >
                    {token.char}
                  </span>
                ))}
              </span>
            </button>

            <p className="hero-caption">
              本页域名为 <span className="caption-highlight">10k.ren</span> · Tenth0usand 的个人入口
            </p>
          </section>

          {/* Single Unified Airy Frost Dock: 4 Quick Links */}
          <section className="quick-dock" aria-label="快捷入口">
            {/* 01: 10k 导航页 (WIP) */}
            <button
              type="button"
              className="dock-cell dock-cell-wip"
              aria-label="10k 导航页，个人聚合站点筹备上线中"
              onClick={handleNavWipClick}
            >
              <div className="cell-head">
                <svg
                  viewBox="0 0 24 24"
                  className="cell-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="4" width="17" height="16" rx="3" />
                  <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
                  <line x1="9.5" y1="9.5" x2="9.5" y2="20" />
                </svg>
                <span className={`wip-marker${navNoteExpanded ? ' is-nudged' : ''}`}>施工中</span>
              </div>

              <div className="cell-body">
                <h2 className="cell-title">10k 导航页</h2>
                <p className={`cell-desc${navNoteExpanded ? ' is-updated' : ''}`}>
                  {navStatusText}
                </p>
              </div>
            </button>

            {/* 02: 我的 Blog */}
            <a
              href="https://blog.10k.ren/"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-cell dock-cell-link"
              aria-label="我的 Blog：blog.10k.ren，技术与随笔"
            >
              <div className="cell-head">
                <svg
                  viewBox="0 0 24 24"
                  className="cell-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 3.5h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
                  <path d="M14.5 3.5V8H19" />
                  <line x1="8.5" y1="12" x2="15.5" y2="12" />
                  <line x1="8.5" y1="16" x2="13" y2="16" />
                </svg>
                <span className="cell-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className="cell-body">
                <h2 className="cell-title">我的 Blog</h2>
                <p className="cell-desc">
                  <span className="cell-host">blog.10k.ren</span> · 技术与随笔
                </p>
              </div>
            </a>

            {/* 03: Steam Profile */}
            <a
              href="https://steamcommunity.com/id/tenth0usand/"
              target="_blank"
              rel="noopener noreferrer"
              className="dock-cell dock-cell-link"
              aria-label="Steam Profile：id/tenth0usand，游戏动态"
            >
              <div className="cell-head">
                <svg
                  viewBox="0 0 24 24"
                  className="cell-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="8.75" />
                  <circle cx="14.75" cy="9.25" r="2.25" />
                  <circle cx="8.75" cy="14.75" r="1.85" />
                  <path d="m10.1 13.4 3.1-2.6" />
                  <path d="m4 11.2 3.3 2" />
                </svg>
                <span className="cell-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className="cell-body">
                <h2 className="cell-title">Steam Profile</h2>
                <p className="cell-desc">
                  <span className="cell-host">id/tenth0usand</span> · 游戏动态
                </p>
              </div>
            </a>

            {/* 04: 我的邮箱 (Non-interactive wrapper with SIBLING <a> and <button>) */}
            <div className="dock-cell dock-mail-cell">
              <a
                href="mailto:mail@10k.ren"
                className="mail-link-area"
                aria-label="发送邮件至 mail@10k.ren"
              >
                <div className="cell-head">
                  <svg
                    viewBox="0 0 24 24"
                    className="cell-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                    <path d="M4.5 7 12 12.8 19.5 7" />
                  </svg>
                  <span className="cell-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className="cell-title-wrap">
                  <h2 className="cell-title">我的邮箱</h2>
                </div>
              </a>

              <div className="mail-bottom-row">
                <a href="mailto:mail@10k.ren" tabIndex={-1} className="cell-desc mail-address">
                  mail@10k.ren
                </a>
                <button
                  type="button"
                  className={`mail-copy-btn${emailCopied ? ' is-copied' : ''}`}
                  aria-label="复制邮箱 mail@10k.ren"
                  onClick={() => void copyEmail()}
                >
                  <span>{emailCopied ? '已复制 ✓' : '复制'}</span>
                </button>
              </div>
            </div>
          </section>
        </main>

        {/* Discreet Footer */}
        <footer className="portal-footer">
          <span className="footer-copy">© {CURRENT_YEAR} 10k.ren</span>
          <Link
            to="/dashboard"
            className="footer-dashboard-link"
            title="前往后台仪表盘 (10k.ren/dashboard)"
          >
            <span>Dashboard</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </div>
    </div>
  )
}
