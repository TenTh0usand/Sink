<script setup lang="ts">
definePageMeta({
  layout: false,
})

useSeoMeta({
  title: '10k.ren — Tenth0usand',
  description: '10k.ren · Tenth0usand 的个人数字空间与常用入口（Blog / Steam / Mail）',
  ogTitle: '10k.ren — Tenth0usand',
  ogDescription: '10k.ren · Tenth0usand 的个人数字空间与常用入口',
  ogType: 'website',
})

useHead({
  meta: [
    { name: 'theme-color', content: '#F3F6FE' },
  ],
  link: [
    { rel: 'canonical', href: 'https://10k.ren/' },
  ],
})

interface GlyphToken {
  char: string
  tone: 'blue' | 'dot' | 'ink'
  isSpace?: boolean
}

const INTRO_FRAMES: { mode: 'count' | 'domain', tokens: GlyphToken[] }[] = [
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

const DOMAIN_TOKENS = INTRO_FRAMES[3]!.tokens
const TEN_K_TOKENS = INTRO_FRAMES[2]!.tokens

const activeTokens = ref<GlyphToken[]>(DOMAIN_TOKENS)
const morphSeed = ref(0)
const displayMode = ref<'domain' | 'count'>('domain')
const isSettled = ref(true)
const domainCopied = ref(false)
const emailCopied = ref(false)
const navNoteExpanded = ref(false)
const navStatusText = ref('个人聚合站点，筹备上线中')
const liveAnnouncement = ref('')

const timers: number[] = []
let autoRevertTimer: number | null = null

function scheduleTimer(fn: () => void, ms: number) {
  const id = window.setTimeout(fn, ms)
  timers.push(id)
  return id
}

function clearAllTimers() {
  for (const id of timers)
    window.clearTimeout(id)
  timers.length = 0
  if (autoRevertTimer !== null) {
    window.clearTimeout(autoRevertTimer)
    autoRevertTimer = null
  }
}

function setWordmark(mode: 'domain' | 'count', tokens: GlyphToken[]) {
  displayMode.value = mode
  activeTokens.value = tokens
  morphSeed.value += 1
}

function toggleWordmark() {
  if (!isSettled.value)
    return

  if (autoRevertTimer !== null) {
    window.clearTimeout(autoRevertTimer)
    autoRevertTimer = null
  }

  if (displayMode.value === 'domain') {
    setWordmark('count', TEN_K_TOKENS)
    liveAnnouncement.value = '已轻触切换为 10,000，3 秒后将自动回落至 10k.ren'
    autoRevertTimer = window.setTimeout(() => {
      setWordmark('domain', DOMAIN_TOKENS)
      autoRevertTimer = null
    }, 3000)
  }
  else {
    setWordmark('domain', DOMAIN_TOKENS)
    liveAnnouncement.value = '已切回 10k.ren'
  }
}

function handleNavWipClick() {
  navNoteExpanded.value = true
  navStatusText.value = '导航页正在编排中，敬请期待'
  liveAnnouncement.value = '10k 导航页正在编排中，敬请期待'
  scheduleTimer(() => {
    navNoteExpanded.value = false
  }, 500)
}

async function copyDomain() {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard)
      await navigator.clipboard.writeText('https://10k.ren')
    domainCopied.value = true
    liveAnnouncement.value = '已复制域名 https://10k.ren'
    scheduleTimer(() => {
      domainCopied.value = false
    }, 2000)
  }
  catch {
    liveAnnouncement.value = '当前环境不支持自动复制，请手动复制 https://10k.ren'
  }
}

async function copyEmail() {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard)
      await navigator.clipboard.writeText('mail@10k.ren')
    emailCopied.value = true
    liveAnnouncement.value = '已复制邮箱 mail@10k.ren'
    scheduleTimer(() => {
      emailCopied.value = false
    }, 2000)
  }
  catch {
    liveAnnouncement.value = '当前环境不支持自动复制，请手动复制 mail@10k.ren'
  }
}

onMounted(() => {
  const prefersReduced = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    setWordmark('domain', DOMAIN_TOKENS)
    isSettled.value = true
    return
  }

  isSettled.value = false
  setWordmark(INTRO_FRAMES[0]!.mode, INTRO_FRAMES[0]!.tokens)

  scheduleTimer(() => {
    setWordmark(INTRO_FRAMES[1]!.mode, INTRO_FRAMES[1]!.tokens)
  }, 320)

  scheduleTimer(() => {
    setWordmark(INTRO_FRAMES[2]!.mode, INTRO_FRAMES[2]!.tokens)
  }, 660)

  scheduleTimer(() => {
    setWordmark(INTRO_FRAMES[3]!.mode, INTRO_FRAMES[3]!.tokens)
    isSettled.value = true
  }, 1080)
})

onBeforeUnmount(() => {
  clearAllTimers()
})
</script>

<template>
  <div class="portal-root">
    <!-- Whisper-soft DeepSeek-inspired atmospheric mist & silk ribbon backdrop -->
    <div class="atmosphere-layer" aria-hidden="true">
      <div class="mist-orb mist-orb-primary" />
      <div class="mist-orb mist-orb-secondary" />
      <svg
        viewBox="0 0 1200 420"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        class="silk-ribbons"
      >
        <defs>
          <linearGradient id="ribbonGradA" x1="40" y1="220" x2="1160" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4D6BFE" stop-opacity="0" />
            <stop offset="22%" stop-color="#4D6BFE" stop-opacity="0.46" />
            <stop offset="56%" stop-color="#6B93FF" stop-opacity="0.54" />
            <stop offset="82%" stop-color="#96B9FF" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#C6DBFF" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="ribbonGradB" x1="80" y1="280" x2="1120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7BA4FF" stop-opacity="0" />
            <stop offset="28%" stop-color="#4D6BFE" stop-opacity="0.3" />
            <stop offset="68%" stop-color="#5D7CFE" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#C2D6FF" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="ribbonFillPrimary" x1="140" y1="100" x2="1060" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4D6BFE" stop-opacity="0" />
            <stop offset="35%" stop-color="#4D6BFE" stop-opacity="0.11" />
            <stop offset="68%" stop-color="#7BA4FF" stop-opacity="0.13" />
            <stop offset="100%" stop-color="#C2D6FF" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="ribbonFillSecondary" x1="180" y1="290" x2="1020" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7BA4FF" stop-opacity="0" />
            <stop offset="48%" stop-color="#5D7CFE" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#C2D6FF" stop-opacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-60 250 C 180 110, 420 335, 665 196 C 870 80, 1030 272, 1260 158 L 1260 232 C 1025 322, 845 148, 650 248 C 405 374, 185 180, -60 295 Z"
          fill="url(#ribbonFillPrimary)"
          class="ribbon-drift-slow"
        />
        <path
          d="M-40 288 C 235 348, 455 112, 695 222 C 895 312, 1065 142, 1240 205 L 1240 245 C 1065 186, 890 342, 690 258 C 455 156, 235 374, -40 318 Z"
          fill="url(#ribbonFillSecondary)"
          class="ribbon-drift-b"
        />
        <path
          d="M-60 254 C 185 106, 415 338, 660 198 C 865 82, 1030 264, 1260 154"
          stroke="url(#ribbonGradA)"
          stroke-width="2"
          stroke-linecap="round"
          class="ribbon-drift-a"
        />
        <path
          d="M-30 286 C 240 350, 455 116, 695 218 C 900 306, 1065 145, 1235 208"
          stroke="url(#ribbonGradB)"
          stroke-width="1.5"
          stroke-linecap="round"
          class="ribbon-drift-b"
        />
        <path
          d="M20 162 C 280 252, 495 88, 765 174 C 955 234, 1090 112, 1230 144"
          stroke="url(#ribbonGradB)"
          stroke-width="1.15"
          stroke-linecap="round"
          stroke-dasharray="4 7"
          class="ribbon-drift-slow"
        />
      </svg>
    </div>

    <span class="sr-only" aria-live="polite">{{ liveAnnouncement }}</span>

    <div class="portal-shell">
      <!-- Minimal Top Bar -->
      <header class="portal-header">
        <button
          type="button"
          class="brand-copy-btn"
          title="点击复制域名 https://10k.ren"
          @click="copyDomain"
        >
          <svg
            viewBox="0 0 24 24"
            class="brand-mark"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 14.5C6.5 8.5 10.2 8.5 12.2 12.2C14.2 15.8 17.6 15.2 20.5 9.5"
              stroke="currentColor"
              stroke-width="1.9"
              stroke-linecap="round"
            />
            <circle cx="19.5" cy="9.5" r="1.8" fill="currentColor" />
          </svg>
          <span class="brand-name">10k.ren</span>
          <span class="brand-copy-tag" :class="{ 'is-copied': domainCopied }">
            {{ domainCopied ? '已复制 ✓' : '复制域名' }}
          </span>
        </button>

        <div class="owner-status" :class="{ 'is-count-active': displayMode === 'count' }">
          <span class="owner-label">Tenth0usand</span>
        </div>
      </header>

      <!-- Weightless Flowing Hero Stage (No heavy black box) -->
      <main class="portal-main">
        <section class="hero-stage" aria-label="10k.ren 动态域名标识">
          <button
            type="button"
            class="hero-wordmark-trigger"
            :aria-label="displayMode === 'domain' ? '当前域名 10k.ren，点击临时切换为 10,000' : '当前显示 10,000，点击恢复 10k.ren'"
            @click="toggleWordmark"
          >
            <span class="hero-ambient-ring" :class="{ 'is-pulse': displayMode === 'count' }" aria-hidden="true" />
            <span
              class="hero-wordmark"
              :class="{ 'is-count-mode': displayMode === 'count' }"
              role="img"
              :aria-label="displayMode === 'domain' ? '10k.ren' : '10,000'"
            >
              <span
                v-for="(token, idx) in activeTokens"
                :key="`${idx}-${token.char}-${displayMode}`"
                class="glyph-flow"
                :class="`
                  glyph-${token.tone}
                `"
                :style="{ animationDelay: `${idx * 18}ms` }"
              >
                {{ token.char }}
              </span>
            </span>
          </button>

          <p class="hero-caption">
            本页域名为 <span class="caption-highlight">10k.ren</span> · Tenth0usand 的个人入口
          </p>
        </section>

        <!-- Single Unified Airy Frost Dock: 4 Quick Links -->
        <section class="quick-dock" aria-label="快捷入口">
          <!-- 01: 10k 导航页 (WIP) -->
          <button
            type="button"
            class="dock-cell dock-cell-wip"
            @click="handleNavWipClick"
          >
            <div class="cell-head">
              <svg viewBox="0 0 24 24" class="cell-icon" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3.5" y="4" width="17" height="16" rx="3" />
                <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
                <line x1="9.5" y1="9.5" x2="9.5" y2="20" />
              </svg>
              <span class="wip-marker" :class="{ 'is-nudged': navNoteExpanded }">施工中</span>
            </div>

            <div class="cell-body">
              <h2 class="cell-title">
                10k 导航页
              </h2>
              <p class="cell-desc" :class="{ 'is-updated': navNoteExpanded }">
                {{ navStatusText }}
              </p>
            </div>
          </button>

          <!-- 02: 我的 Blog -->
          <a
            href="https://blog.10k.ren/"
            target="_blank"
            rel="noopener noreferrer"
            class="dock-cell dock-cell-link"
          >
            <div class="cell-head">
              <svg viewBox="0 0 24 24" class="cell-icon" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 3.5h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
                <path d="M14.5 3.5V8H19" />
                <line x1="8.5" y1="12" x2="15.5" y2="12" />
                <line x1="8.5" y1="16" x2="13" y2="16" />
              </svg>
              <span class="cell-arrow" aria-hidden="true">↗</span>
            </div>

            <div class="cell-body">
              <h2 class="cell-title">
                我的 Blog
              </h2>
              <p class="cell-desc">
                <span class="cell-host">blog.10k.ren</span> · 技术与随笔
              </p>
            </div>
          </a>

          <!-- 03: Steam Profile -->
          <a
            href="https://steamcommunity.com/id/tenth0usand/"
            target="_blank"
            rel="noopener noreferrer"
            class="dock-cell dock-cell-link"
          >
            <div class="cell-head">
              <svg viewBox="0 0 24 24" class="cell-icon" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8.75" />
                <circle cx="14.75" cy="9.25" r="2.25" />
                <circle cx="8.75" cy="14.75" r="1.85" />
                <path d="m10.1 13.4 3.1-2.6" />
                <path d="m4 11.2 3.3 2" />
              </svg>
              <span class="cell-arrow" aria-hidden="true">↗</span>
            </div>

            <div class="cell-body">
              <h2 class="cell-title">
                Steam Profile
              </h2>
              <p class="cell-desc">
                <span class="cell-host">id/tenth0usand</span> · 游戏动态
              </p>
            </div>
          </a>

          <!-- 04: 我的邮箱 (Non-interactive wrapper with SIBLING <a> and <button>) -->
          <div class="dock-cell dock-mail-cell">
            <a
              href="mailto:mail@10k.ren"
              class="mail-link-area"
              aria-label="发送邮件至 mail@10k.ren"
            >
              <div class="cell-head">
                <svg viewBox="0 0 24 24" class="cell-icon" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                  <path d="M4.5 7 12 12.8 19.5 7" />
                </svg>
                <span class="cell-arrow" aria-hidden="true">↗</span>
              </div>

              <div class="cell-title-wrap">
                <h2 class="cell-title">
                  我的邮箱
                </h2>
              </div>
            </a>

            <div class="mail-bottom-row">
              <a
                href="mailto:mail@10k.ren"
                tabindex="-1"
                class="cell-desc mail-address"
              >
                mail@10k.ren
              </a>
              <button
                type="button"
                class="mail-copy-btn"
                :class="{ 'is-copied': emailCopied }"
                aria-label="复制邮箱 mail@10k.ren"
                @click="copyEmail"
              >
                <span>{{ emailCopied ? '已复制 ✓' : '复制' }}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <!-- Discreet Footer -->
      <footer class="portal-footer">
        <span class="footer-copy">© {{ new Date().getFullYear() }} 10k.ren</span>
        <NuxtLink
          to="/dashboard"
          class="footer-dashboard-link"
          title="前往后台仪表盘 (10k.ren/dashboard)"
        >
          <span>Dashboard</span>
          <span aria-hidden="true">↗</span>
        </NuxtLink>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Hard-isolated airy DeepSeek-style light palette (immune to global .dark) */
.portal-root {
  --bg-top: #f3f6fe;
  --bg-mid: #fafbfd;
  --bg-bottom: #ffffff;
  --ds-blue: #4d6bfe;
  --ds-blue-deep: #3452df;
  --ds-blue-soft: rgba(77, 107, 254, 0.08);
  --ds-blue-border: rgba(77, 107, 254, 0.24);
  --surface-dock: rgba(255, 255, 255, 0.84);
  --surface-hover: rgba(244, 247, 255, 0.72);
  --hairline: #e5ecf6;
  --hairline-inner: #edf2fa;
  --ink-primary: #182032;
  --ink-secondary: #556176;
  --ink-muted: #8691a1;

  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow-x: clip;
  background: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-mid) 52%, var(--bg-bottom) 100%);
  color: var(--ink-primary);
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'PingFang SC',
    'Hiragino Sans GB',
    'Microsoft YaHei',
    sans-serif;
  display: flex;
  flex-direction: column;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Atmospheric Mist & Flowing Silk Backdrop */
.atmosphere-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.mist-orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(72px);
}

.mist-orb-primary {
  width: min(760px, 90vw);
  height: 360px;
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(77, 107, 254, 0.13) 0%, rgba(123, 164, 255, 0.06) 52%, transparent 78%);
}

.mist-orb-secondary {
  width: min(520px, 75vw);
  height: 280px;
  top: 26%;
  left: 62%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(138, 180, 255, 0.14) 0%, transparent 72%);
}

.silk-ribbons {
  position: absolute;
  top: 2%;
  left: 50%;
  transform: translateX(-50%);
  width: min(1440px, 136vw);
  height: 460px;
  opacity: 1;
}

.ribbon-drift-a {
  animation: ribbonFloatA 12s ease-in-out infinite alternate;
  transform-origin: center center;
}

.ribbon-drift-b {
  animation: ribbonFloatB 15s ease-in-out infinite alternate;
  transform-origin: center center;
}

.ribbon-drift-slow {
  animation: ribbonFloatSlow 18s ease-in-out infinite alternate;
  transform-origin: center center;
}

/* Main Container */
.portal-shell {
  position: relative;
  z-index: 1;
  flex: 1 0 auto;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  padding: clamp(18px, 3vw, 32px) clamp(16px, 3.2vw, 32px) clamp(18px, 2.6vw, 28px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(20px, 3.5vh, 36px);
  box-sizing: border-box;
}

/* Minimal Header */
.portal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 40px;
}

.brand-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 6px 10px 6px 8px;
  margin-left: -8px;
  border-radius: 9999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink-primary);
  cursor: pointer;
  transition:
    background-color 180ms ease,
    border-color 180ms ease;
}

.brand-copy-btn:hover,
.brand-copy-btn:focus-visible {
  background-color: rgba(255, 255, 255, 0.78);
  border-color: var(--hairline);
}

.brand-mark {
  width: 22px;
  height: 22px;
  color: var(--ds-blue);
  flex-shrink: 0;
}

.brand-name {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink-primary);
}

.brand-copy-tag {
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 9px;
  border-radius: 9999px;
  color: var(--ink-secondary);
  background-color: rgba(77, 107, 254, 0.07);
  transition:
    background-color 180ms ease,
    color 180ms ease;
}

.brand-copy-btn:hover .brand-copy-tag {
  color: var(--ds-blue);
  background-color: rgba(77, 107, 254, 0.12);
}

.brand-copy-tag.is-copied {
  background-color: var(--ds-blue-deep);
  color: #ffffff;
}

.owner-status {
  display: inline-flex;
  align-items: center;
  font-size: 13px;
  color: var(--ink-muted);
  transition: color 220ms ease;
}

.owner-status.is-count-active {
  color: var(--ds-blue-deep);
}

.owner-label {
  font-weight: 400;
  letter-spacing: 0.01em;
}

/* Main Vertical Composition */
.portal-main {
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: clamp(32px, 5.5vh, 56px);
}

/* Flowing Weightless Hero */
.hero-stage {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
  padding: clamp(8px, 2vh, 22px) 0;
}

.hero-wordmark-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  border: none;
  border-radius: 9999px;
  background: transparent;
  cursor: pointer;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-wordmark-trigger:hover {
  transform: translateY(-2px);
}

.hero-wordmark-trigger:active {
  transform: scale(0.985);
}

.hero-ambient-ring {
  position: absolute;
  inset: -6px -18px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(77, 107, 254, 0.08) 0%, rgba(255, 255, 255, 0) 70%);
  opacity: 0;
  transform: scale(0.94);
  transition:
    opacity 320ms ease,
    transform 320ms ease;
  pointer-events: none;
}

.hero-wordmark-trigger:hover .hero-ambient-ring,
.hero-ambient-ring.is-pulse {
  opacity: 1;
  transform: scale(1.03);
}

.hero-wordmark {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  font-size: clamp(3.6rem, 11vw, 7.2rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
  user-select: none;
}

.glyph-flow {
  display: inline-block;
  animation: glyphGlideIn 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
  will-change: transform, opacity, filter;
}

.glyph-blue {
  background: linear-gradient(135deg, #3554f0 0%, #4d6bfe 48%, #779eff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.glyph-dot {
  color: var(--ds-blue);
  margin: 0 0.01em;
}

.glyph-ink {
  color: var(--ink-primary);
}

.hero-caption {
  margin: 2px 0 0;
  max-width: 560px;
  font-size: clamp(13.5px, 1.5vw, 15.5px);
  line-height: 1.65;
  font-weight: 400;
  color: var(--ink-secondary);
}

.caption-highlight {
  font-weight: 500;
  color: var(--ink-primary);
}

/* Single Unified Frosted Dock (NO 4 detached boxed cards, NO decorative icon circles) */
.quick-dock {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  background-color: var(--surface-dock);
  backdrop-filter: blur(18px);
  border: 1px solid var(--hairline);
  border-radius: 20px;
  box-shadow:
    0 22px 48px -32px rgba(77, 107, 254, 0.2),
    0 4px 18px -10px rgba(24, 32, 50, 0.05);
  overflow: hidden;
}

.dock-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 128px;
  padding: 20px 22px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--hairline-inner);
  text-align: left;
  text-decoration: none;
  color: var(--ink-primary);
  transition: background-color 200ms ease;
}

.dock-cell:last-child {
  border-right: none;
}

.dock-cell-link,
.dock-cell-wip {
  cursor: pointer;
}

.dock-cell-link:hover,
.dock-cell-wip:hover {
  background-color: var(--surface-hover);
}

.cell-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 24px;
}

.cell-icon {
  width: 19px;
  height: 19px;
  color: var(--ink-secondary);
  transition:
    color 200ms ease,
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dock-cell-link:hover .cell-icon,
.dock-cell-wip:hover .cell-icon,
.mail-link-area:hover .cell-icon {
  color: var(--ds-blue);
  transform: translateY(-1px);
}

.cell-arrow {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
  transition:
    color 200ms ease,
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dock-cell-link:hover .cell-arrow,
.mail-link-area:hover .cell-arrow {
  color: var(--ds-blue);
  transform: translate(2px, -2px);
}

.wip-marker {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--ink-muted);
  transition:
    color 200ms ease,
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dock-cell-wip:hover .wip-marker,
.wip-marker.is-nudged {
  color: var(--ds-blue-deep);
}

.wip-marker.is-nudged {
  transform: translateY(-2px);
}

.cell-body,
.cell-title-wrap {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.cell-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--ink-primary);
}

.cell-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-muted);
  transition: color 200ms ease;
}

.cell-desc.is-updated {
  color: var(--ds-blue-deep);
}

.cell-host {
  color: var(--ink-secondary);
}

/* Slot 04: Sibling <a> and <button> matching identical 2-row column rhythm */
.dock-cell.dock-mail-cell {
  padding: 0;
  justify-content: flex-start;
}

.mail-link-area {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 20px 22px 4px;
  text-decoration: none;
  color: var(--ink-primary);
  transition: background-color 200ms ease;
}

.mail-link-area:hover {
  background-color: var(--surface-hover);
}

.mail-bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 22px 20px;
}

.mail-address {
  color: var(--ink-secondary);
  text-decoration: none;
  word-break: break-all;
}

.mail-address:hover {
  color: var(--ds-blue-deep);
}

.mail-copy-btn {
  flex-shrink: 0;
  min-height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 10px;
  border-radius: 9999px;
  border: 1px solid var(--hairline);
  background-color: rgba(244, 247, 255, 0.85);
  color: var(--ink-secondary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    color 180ms ease,
    transform 120ms ease;
}

.mail-copy-btn:hover {
  border-color: var(--ds-blue-border);
  background-color: var(--ds-blue-soft);
  color: var(--ds-blue-deep);
}

.mail-copy-btn:active {
  transform: scale(0.98);
}

.mail-copy-btn.is-copied {
  background-color: var(--ds-blue-deep);
  border-color: var(--ds-blue-deep);
  color: #ffffff;
}

/* Discreet Footer */
.portal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 4px 0;
}

.footer-copy {
  font-size: 12px;
  color: var(--ink-muted);
}

.footer-dashboard-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-muted);
  text-decoration: none;
  transition:
    color 180ms ease,
    background-color 180ms ease;
}

.footer-dashboard-link:hover,
.footer-dashboard-link:focus-visible {
  color: var(--ds-blue);
  background-color: var(--ds-blue-soft);
}

/* Keyframes */
@keyframes glyphGlideIn {
  0% {
    opacity: 0.18;
    transform: translateY(10px) scale(0.97);
    filter: blur(3px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@keyframes ribbonFloatA {
  0% {
    transform: translate3d(-10px, 4px, 0) scaleY(0.98);
  }
  100% {
    transform: translate3d(12px, -6px, 0) scaleY(1.03);
  }
}

@keyframes ribbonFloatB {
  0% {
    transform: translate3d(10px, -5px, 0) scaleY(1.02);
  }
  100% {
    transform: translate3d(-12px, 6px, 0) scaleY(0.97);
  }
}

@keyframes ribbonFloatSlow {
  0% {
    transform: translate3d(0, 3px, 0);
  }
  100% {
    transform: translate3d(0, -5px, 0);
  }
}

/* Tablet & 200% zoom (640px - 959px): clean 2x2 unified grid */
@media (max-width: 959px) {
  .quick-dock {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .quick-dock > .dock-cell {
    min-height: 122px;
    border-bottom: 1px solid var(--hairline-inner);
  }

  .quick-dock > .dock-cell:nth-child(2n) {
    border-right: none;
  }

  .quick-dock > .dock-cell:nth-last-child(-n + 2) {
    border-bottom: none;
  }
}

/* Mobile (< 640px): compact single-column dock so all 4 links + /dashboard fit comfortably in 844px */
@media (max-width: 639px) {
  .portal-shell {
    padding: 12px 14px 14px;
    gap: 12px;
  }

  .portal-main {
    gap: 16px;
  }

  .hero-stage {
    padding: 2px 0;
    gap: 8px;
  }

  .hero-wordmark-trigger {
    padding: 4px 10px;
  }

  .hero-wordmark {
    font-size: clamp(2.85rem, 13.5vw, 3.8rem);
  }

  .hero-caption {
    font-size: 13px;
    line-height: 1.5;
  }

  .quick-dock {
    grid-template-columns: minmax(0, 1fr);
    border-radius: 16px;
  }

  .quick-dock > .dock-cell {
    min-height: 0;
    padding: 13px 16px;
    border-right: none;
  }

  .quick-dock > .dock-cell.dock-mail-cell {
    padding: 0;
  }

  .quick-dock > .dock-cell:not(:last-child) {
    border-bottom: 1px solid var(--hairline-inner);
  }

  .quick-dock > .dock-cell:last-child {
    border-bottom: none;
  }

  .cell-body,
  .cell-title-wrap {
    margin-top: 8px;
    gap: 3px;
  }

  .cell-title {
    font-size: 15px;
  }

  .mail-link-area {
    padding: 13px 16px 3px;
  }

  .mail-bottom-row {
    padding: 0 16px 12px;
  }

  .mail-copy-btn {
    min-height: 32px;
    padding: 4px 12px;
  }
}

@media (max-width: 420px) {
  .owner-status {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glyph-flow,
  .ribbon-drift-a,
  .ribbon-drift-b,
  .ribbon-drift-slow,
  .hero-wordmark-trigger,
  .dock-cell,
  .cell-icon,
  .cell-arrow {
    animation: none !important;
    transition: none !important;
  }
}
</style>
