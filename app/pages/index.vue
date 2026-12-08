<script setup lang="ts">
import { toast } from 'vue-sonner'

definePageMeta({
  layout: false,
})

useSeoMeta({
  title: '10k.ren — Tenth0usand',
  description: '10k.ren · Tenth0usand 的个人主页与数字空间入口（Blog / Steam / Mail）',
  ogTitle: '10k.ren — Tenth0usand',
  ogDescription: '10k.ren · Tenth0usand 的个人主页与数字空间入口',
  ogType: 'website',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://10k.ren/' },
  ],
})

const tiltStyle = ref<Record<string, string>>({})
const navWobble = ref(false)
const emailCopied = ref(false)
const domainCopied = ref(false)
const cardSpotlights = ref<Record<string, { x: string, y: string, active: boolean }>>({})

function handleHeroPointerMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el)
    return
  const rect = el.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  tiltStyle.value = {
    transform: `perspective(900px) rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 14).toFixed(2)}deg) translateZ(6px)`,
  }
}

function resetHeroTilt() {
  tiltStyle.value = {
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
  }
}

function handleCardPointerMove(key: string, e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el)
    return
  const rect = el.getBoundingClientRect()
  cardSpotlights.value[key] = {
    x: `${e.clientX - rect.left}px`,
    y: `${e.clientY - rect.top}px`,
    active: true,
  }
}

function handleCardPointerLeave(key: string) {
  if (cardSpotlights.value[key])
    cardSpotlights.value[key].active = false
}

function spotlightStyle(key: string) {
  const spot = cardSpotlights.value[key]
  if (!spot || !spot.active)
    return { opacity: '0' }
  return {
    opacity: '1',
    background: `radial-gradient(280px circle at ${spot.x} ${spot.y}, rgba(56, 189, 248, 0.14), rgba(167, 139, 250, 0.06) 45%, transparent 75%)`,
  }
}

function handleNavSoonClick() {
  navWobble.value = true
  setTimeout(() => {
    navWobble.value = false
  }, 460)
  toast.info('10k 导航页正在施工中，敬请期待')
}

async function copyText(text: string, kind: 'email' | 'domain') {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard)
      await navigator.clipboard.writeText(text)
    if (kind === 'email') {
      emailCopied.value = true
      toast.success(`已复制邮箱 ${text}`)
      setTimeout(() => {
        emailCopied.value = false
      }, 2200)
    }
    else {
      domainCopied.value = true
      toast.success(`已复制本页地址 ${text}`)
      setTimeout(() => {
        domainCopied.value = false
      }, 2200)
    }
  }
  catch {
    toast.error('当前环境不支持自动复制，请手动复制')
  }
}
</script>

<template>
  <div class="landing-shell">
    <!-- Ambient Animated Background -->
    <div aria-hidden="true" class="ambient-layer">
      <div class="aurora-orb orb-cyan" />
      <div class="aurora-orb orb-violet" />
      <div class="aurora-orb orb-amber" />
      <div class="grid-mesh" />
      <div class="radial-vignette" />
    </div>

    <main
      class="
        relative z-10 mx-auto flex min-h-svh w-full max-w-4xl flex-col
        justify-between px-5 py-10
        sm:px-8 sm:py-14
      "
    >
      <!-- Top Bar: Domain Identity Badge -->
      <header class="flex items-center justify-between gap-4">
        <button
          type="button"
          class="domain-pill group"
          title="点击复制 https://10k.ren"
          @click="copyText('https://10k.ren', 'domain')"
        >
          <span class="pulse-dot" aria-hidden="true" />
          <span
            class="font-mono text-xs font-medium tracking-wider text-slate-200"
          >
            10k.ren
          </span>
          <span class="h-3 w-px bg-white/15" aria-hidden="true" />
          <span
            class="
              text-[11px] text-slate-400 transition-colors
              group-hover:text-cyan-300
            "
          >
            {{ domainCopied ? '已复制' : 'DOMAIN VERIFIED' }}
          </span>
        </button>

        <span
          class="
            hidden font-mono text-[11px] tracking-[0.2em] text-slate-500
            uppercase
            sm:inline
          "
        >
          Tenth0usand · Portal
        </span>
      </header>

      <!-- Hero Section: Kinetic Logo + Domain Intro -->
      <section
        class="
          my-auto py-10
          sm:py-12
        "
      >
        <div class="flex flex-col items-center text-center">
          <!-- Interactive Kinetic 10K Emblem -->
          <div
            class="emblem-stage mb-7"
            @mousemove="handleHeroPointerMove"
            @mouseleave="resetHeroTilt"
          >
            <div class="emblem-tilt" :style="tiltStyle">
              <div class="emblem-glow" aria-hidden="true" />
              <svg
                viewBox="0 0 180 180"
                class="
                  size-36 drop-shadow-[0_14px_38px_rgba(34,211,238,0.22)]
                  sm:size-44
                "
                role="img"
                aria-label="10k.ren dynamic geometric logo"
              >
                <defs>
                  <linearGradient id="ringA" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="50%" stop-color="#818cf8" />
                    <stop offset="100%" stop-color="#f472b6" stop-opacity="0.2" />
                  </linearGradient>
                  <linearGradient id="ringB" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.9" />
                    <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="#a78bfa" />
                  </linearGradient>
                  <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0f172a" />
                    <stop offset="100%" stop-color="#1e293b" />
                  </linearGradient>
                  <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#e0f2fe" />
                    <stop offset="50%" stop-color="#7dd3fc" />
                    <stop offset="100%" stop-color="#c4b5fd" />
                  </linearGradient>
                </defs>

                <!-- Outer Dashed Orbit -->
                <g class="orbit-cw">
                  <circle
                    cx="90"
                    cy="90"
                    r="80"
                    fill="none"
                    stroke="url(#ringA)"
                    stroke-width="1.5"
                    stroke-dasharray="14 8 4 8"
                    stroke-linecap="round"
                  />
                  <circle cx="90" cy="10" r="3" fill="#38bdf8" />
                  <circle cx="170" cy="90" r="2.2" fill="#a78bfa" />
                </g>

                <!-- Counter-Rotating Inner Arc -->
                <g class="orbit-ccw">
                  <circle
                    cx="90"
                    cy="90"
                    r="66"
                    fill="none"
                    stroke="url(#ringB)"
                    stroke-width="1.4"
                    stroke-dasharray="48 18 16 18"
                    stroke-linecap="round"
                  />
                  <circle cx="90" cy="156" r="2.6" fill="#2dd4bf" />
                </g>

                <!-- Faceted Hex Core -->
                <polygon
                  points="90,34 138,62 138,118 90,146 42,118 42,62"
                  fill="url(#coreGrad)"
                  stroke="rgba(148, 163, 184, 0.32)"
                  stroke-width="1.5"
                />
                <polygon
                  points="90,41 132,65.5 132,114.5 90,139 48,114.5 48,65.5"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.25)"
                  stroke-width="1"
                />

                <!-- Dynamic 10K Monogram -->
                <text
                  x="90"
                  y="95"
                  text-anchor="middle"
                  fill="url(#textGrad)"
                  font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                  font-size="30"
                  font-weight="800"
                  letter-spacing="1.5"
                >
                  10K
                </text>
                <text
                  x="90"
                  y="114"
                  text-anchor="middle"
                  fill="#94a3b8"
                  font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                  font-size="9.5"
                  font-weight="600"
                  letter-spacing="2.8"
                >
                  .REN
                </text>
              </svg>
            </div>
          </div>

          <!-- Shimmering Domain Headline & Brief -->
          <h1
            class="
              hero-wordmark text-5xl font-bold tracking-tight
              sm:text-6xl
            "
          >
            10k.ren
          </h1>
          <p
            class="
              mt-3 text-base font-medium text-slate-300
              sm:text-lg
            "
          >
            Tenth0usand 的个人数字空间与常驻入口
          </p>
          <p class="mt-2 max-w-lg text-sm/relaxed text-slate-400">
            本页域名为 <code
              class="
                rounded-sm bg-white/8 px-1.5 py-0.5 font-mono text-xs
                text-cyan-300
              "
            >10k.ren</code> —— 汇聚个人博客、游戏主页与常用联络方式，折腾技术、记录日常。
          </p>
        </div>

        <!-- 4 Quick-Link Bento Grid -->
        <div
          class="
            mt-10 grid grid-cols-1 gap-4
            sm:grid-cols-2
          "
        >
          <!-- 1. 10k 导航页 (Coming Soon) -->
          <button
            type="button"
            class="glass-card text-left"
            :class="{ 'is-wobbling': navWobble }"
            @mousemove="handleCardPointerMove('nav', $event)"
            @mouseleave="handleCardPointerLeave('nav')"
            @click="handleNavSoonClick"
          >
            <div class="card-spotlight" :style="spotlightStyle('nav')" aria-hidden="true" />
            <div class="relative z-10 flex items-start justify-between gap-3">
              <div
                class="
                  icon-badge border-amber-400/25 bg-amber-400/10 text-amber-300
                "
              >
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5" />
                </svg>
              </div>
              <span
                class="
                  inline-flex items-center gap-1.5 rounded-full border
                  border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px]
                  font-medium text-amber-300
                "
              >
                <span class="size-1.5 animate-pulse rounded-full bg-amber-400" aria-hidden="true" />
                还没做好 · Coming Soon
              </span>
            </div>
            <div class="relative z-10 mt-5">
              <div
                class="
                  flex items-center gap-2 text-base font-semibold text-slate-100
                "
              >
                10k 导航页
              </div>
              <p class="mt-1 text-xs/relaxed text-slate-400">
                自建服务与常用书签总览（页面仍在打磨中，点击查看状态）
              </p>
            </div>
          </button>

          <!-- 2. Blog -->
          <a
            href="https://blog.10k.ren/"
            target="_blank"
            rel="noopener noreferrer"
            class="glass-card group"
            @mousemove="handleCardPointerMove('blog', $event)"
            @mouseleave="handleCardPointerLeave('blog')"
          >
            <div class="card-spotlight" :style="spotlightStyle('blog')" aria-hidden="true" />
            <div class="relative z-10 flex items-start justify-between gap-3">
              <div
                class="
                  icon-badge border-cyan-400/25 bg-cyan-400/10 text-cyan-300
                "
              >
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  <path d="M8 7h8" />
                  <path d="M8 11h6" />
                </svg>
              </div>
              <span class="arrow-chip">
                <svg
                  viewBox="0 0 24 24" class="
                    size-3.5 transition-transform duration-200
                    group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                  " fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div class="relative z-10 mt-5">
              <div
                class="
                  text-base font-semibold text-slate-100 transition-colors
                  group-hover:text-cyan-200
                "
              >
                我的 Blog
              </div>
              <p class="mt-1 font-mono text-xs text-slate-400">
                blog.10k.ren · 技术记录与随笔
              </p>
            </div>
          </a>

          <!-- 3. Steam Profile -->
          <a
            href="https://steamcommunity.com/id/tenth0usand/"
            target="_blank"
            rel="noopener noreferrer"
            class="glass-card group"
            @mousemove="handleCardPointerMove('steam', $event)"
            @mouseleave="handleCardPointerLeave('steam')"
          >
            <div class="card-spotlight" :style="spotlightStyle('steam')" aria-hidden="true" />
            <div class="relative z-10 flex items-start justify-between gap-3">
              <div
                class="
                  icon-badge border-indigo-400/25 bg-indigo-400/10
                  text-indigo-300
                "
              >
                <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M11.98 2a10 10 0 0 0-9.8 8.05l5.3 2.19a2.84 2.84 0 0 1 1.6-.49l.13.01 2.36-3.42v-.05a3.78 3.78 0 1 1 3.78 3.78h-.09l-3.36 2.4c0 .04.01.09.01.14a2.84 2.84 0 0 1-5.62.58l-3.81-1.57A10 10 0 1 0 11.98 2Zm-3.6 15.17a2.14 2.14 0 0 0 2.79-1.15 2.13 2.13 0 0 0-1.15-2.79l-1.36-.56a1.61 1.61 0 0 1 2.09-.86 1.6 1.6 0 0 1 .86 2.09 1.61 1.61 0 0 1-.86.86l1.36.56a2.14 2.14 0 0 0-3.73 1.85Zm8.99-7.95a2.52 2.52 0 1 0-5.04 0 2.52 2.52 0 0 0 5.04 0Zm-4.4 0a1.89 1.89 0 1 1 3.78 0 1.89 1.89 0 0 1-3.78 0Z" />
                </svg>
              </div>
              <span class="arrow-chip">
                <svg
                  viewBox="0 0 24 24" class="
                    size-3.5 transition-transform duration-200
                    group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                  " fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div class="relative z-10 mt-5">
              <div
                class="
                  text-base font-semibold text-slate-100 transition-colors
                  group-hover:text-indigo-200
                "
              >
                Steam Profile
              </div>
              <p class="mt-1 font-mono text-xs text-slate-400">
                ID: tenth0usand · 游戏库与动态
              </p>
            </div>
          </a>

          <!-- 4. Mail -->
          <a
            href="mailto:mail@10k.ren"
            class="glass-card group"
            @mousemove="handleCardPointerMove('mail', $event)"
            @mouseleave="handleCardPointerLeave('mail')"
          >
            <div class="card-spotlight" :style="spotlightStyle('mail')" aria-hidden="true" />
            <div class="relative z-10 flex items-start justify-between gap-3">
              <div
                class="
                  icon-badge border-emerald-400/25 bg-emerald-400/10
                  text-emerald-300
                "
              >
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <button
                type="button"
                class="
                  inline-flex items-center gap-1 rounded-full border
                  border-white/12 bg-white/6 px-2.5 py-1 text-[11px]
                  text-slate-300 transition-colors
                  hover:border-emerald-400/40 hover:bg-emerald-400/15
                  hover:text-emerald-200
                "
                title="复制邮箱地址"
                @click.stop.prevent="copyText('mail@10k.ren', 'email')"
              >
                <svg
                  v-if="emailCopied" viewBox="0 0 24 24" class="
                    size-3 text-emerald-300
                  " fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <svg v-else viewBox="0 0 24 24" class="size-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                <span>{{ emailCopied ? '已复制' : '复制' }}</span>
              </button>
            </div>
            <div class="relative z-10 mt-5">
              <div
                class="
                  text-base font-semibold text-slate-100 transition-colors
                  group-hover:text-emerald-200
                "
              >
                我的邮箱
              </div>
              <p class="mt-1 font-mono text-xs text-slate-400">
                mail@10k.ren · 点击发信或复制
              </p>
            </div>
          </a>
        </div>
      </section>

      <!-- Minimalist Footer with Discreet Dashboard Trigger -->
      <footer
        class="
          flex items-center justify-between gap-4 border-t border-white/8 pt-5
          text-xs text-slate-500
        "
      >
        <span class="font-mono">© {{ new Date().getFullYear() }} 10k.ren</span>

        <NuxtLink
          to="/dashboard"
          class="
            inline-flex items-center gap-1.5 rounded-md border border-white/8
            bg-white/3 px-2.5 py-1 font-mono text-[11px] text-slate-400
            opacity-35 transition-all duration-200
            hover:border-white/20 hover:bg-white/8 hover:text-slate-200
            hover:opacity-95
            focus-visible:opacity-100
          "
          title="前往仪表盘 (10k.ren/dashboard)"
        >
          <svg viewBox="0 0 24 24" class="size-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="7" height="9" x="3" y="3" rx="1" />
            <rect width="7" height="5" x="14" y="3" rx="1" />
            <rect width="7" height="9" x="14" y="12" rx="1" />
            <rect width="7" height="5" x="3" y="16" rx="1" />
          </svg>
          <span>Dashboard</span>
        </NuxtLink>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.landing-shell {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  background-color: #07090f;
  color: #f8fafc;
}

.ambient-layer {
  pointer-events: none;
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.aurora-orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(90px);
  opacity: 0.34;
  will-change: transform;
}

.orb-cyan {
  top: -14%;
  left: -8%;
  width: 34rem;
  height: 34rem;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.45), transparent 70%);
  animation: driftA 18s ease-in-out infinite alternate;
}

.orb-violet {
  right: -10%;
  bottom: -16%;
  width: 38rem;
  height: 38rem;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.38), transparent 70%);
  animation: driftB 22s ease-in-out infinite alternate;
}

.orb-amber {
  top: 42%;
  left: 55%;
  width: 22rem;
  height: 22rem;
  opacity: 0.16;
  background: radial-gradient(circle, rgba(45, 212, 191, 0.4), transparent 72%);
  animation: driftA 25s ease-in-out infinite alternate-reverse;
}

.grid-mesh {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(circle at 50% 42%, rgba(0, 0, 0, 0.9) 18%, transparent 78%);
}

.radial-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 35%, transparent 30%, rgba(5, 7, 13, 0.85) 100%);
}

.domain-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(15, 23, 42, 0.65);
  padding: 0.4rem 0.85rem;
  backdrop-filter: blur(14px);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;
}

.domain-pill:hover {
  border-color: rgba(56, 189, 248, 0.45);
  background: rgba(15, 23, 42, 0.85);
}

.pulse-dot {
  position: relative;
  display: inline-block;
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 9999px;
  background: #34d399;
  box-shadow: 0 0 12px rgba(52, 211, 153, 0.85);
}

.pulse-dot::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 9999px;
  border: 1px solid rgba(52, 211, 153, 0.65);
  animation: pingSlow 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.emblem-stage {
  position: relative;
  padding: 0.5rem;
}

.emblem-tilt {
  position: relative;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.emblem-glow {
  position: absolute;
  inset: 14%;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.3), rgba(167, 139, 250, 0.16) 55%, transparent 75%);
  filter: blur(22px);
  animation: breathe 4.5s ease-in-out infinite;
}

.orbit-cw {
  transform-origin: 90px 90px;
  animation: spinCW 26s linear infinite;
}

.orbit-ccw {
  transform-origin: 90px 90px;
  animation: spinCCW 19s linear infinite;
}

.hero-wordmark {
  background: linear-gradient(110deg, #f8fafc 10%, #7dd3fc 42%, #c4b5fd 72%, #f8fafc 95%);
  background-size: 220% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmerText 7s ease-in-out infinite;
}

.glass-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border-radius: 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.45));
  padding: 1.35rem;
  backdrop-filter: blur(16px);
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.glass-card:hover {
  transform: translateY(-3px);
  border-color: rgba(125, 211, 252, 0.34);
  box-shadow: 0 18px 36px -18px rgba(14, 165, 233, 0.35);
}

.card-spotlight {
  pointer-events: none;
  position: absolute;
  inset: 0;
  transition: opacity 0.25s ease;
}

.icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  border-width: 1px;
}

.arrow-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: #94a3b8;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.glass-card:hover .arrow-chip {
  border-color: rgba(125, 211, 252, 0.35);
  color: #e2e8f0;
}

.is-wobbling {
  animation: gentleShake 0.42s ease-in-out;
}

@keyframes spinCW {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes spinCCW {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

@keyframes shimmerText {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes breathe {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.95);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.06);
  }
}

@keyframes driftA {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(40px, 28px, 0) scale(1.08);
  }
}

@keyframes driftB {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(-44px, -24px, 0) scale(1.1);
  }
}

@keyframes pingSlow {
  75%,
  100% {
    transform: scale(2.1);
    opacity: 0;
  }
}

@keyframes gentleShake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-4px);
  }
  50% {
    transform: translateX(4px);
  }
  75% {
    transform: translateX(-2px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .aurora-orb,
  .orbit-cw,
  .orbit-ccw,
  .emblem-glow,
  .hero-wordmark,
  .pulse-dot::after {
    animation: none !important;
  }
}
</style>
