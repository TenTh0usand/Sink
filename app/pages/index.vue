<script setup lang="ts">
definePageMeta({
  layout: false,
})

useSeoMeta({
  title: '10k.ren — Tenth0usand',
  description: '10k.ren · Tenth0usand 的个人数字入口与配线面板（Blog / Steam / Mail）',
  ogTitle: '10k.ren — Tenth0usand',
  ogDescription: '10k.ren · Tenth0usand 的个人数字入口与配线面板',
  ogType: 'website',
})

useHead({
  meta: [
    { name: 'theme-color', content: '#EAE6DF' },
  ],
  link: [
    { rel: 'canonical', href: 'https://10k.ren/' },
  ],
})

interface FlapSlot {
  char: string
  flipKey: number
  isSeparator?: boolean
}

const SEQUENCE_FRAMES: string[][] = [
  [' ', '0', '9', ',', '9', '9', '8'],
  [' ', '0', '9', ',', '9', '9', '9'],
  [' ', '1', '0', ',', '0', '0', '0'],
  ['1', '0', 'k', '.', 'r', 'e', 'n'],
]

const DOMAIN_CHARS = ['1', '0', 'k', '.', 'r', 'e', 'n']
const TEN_THOUSAND_CHARS = [' ', '1', '0', ',', '0', '0', '0']

const slots = ref<FlapSlot[]>(
  DOMAIN_CHARS.map((char, idx) => ({
    char,
    flipKey: 0,
    isSeparator: idx === 3,
  })),
)

const displayMode = ref<'domain' | 'count'>('domain')
const isSettled = ref(true)
const domainCopied = ref(false)
const emailCopied = ref(false)
const guardActive = ref(false)
const guardMessage = ref('PREP · 施工中')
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

function applyChars(nextChars: string[]) {
  slots.value.forEach((slot, idx) => {
    const next = nextChars[idx] ?? ' '
    if (slot.char !== next) {
      slot.char = next
      slot.flipKey += 1
    }
  })
}

function triggerDisplayToggle() {
  if (!isSettled.value)
    return

  if (autoRevertTimer !== null) {
    window.clearTimeout(autoRevertTimer)
    autoRevertTimer = null
  }

  if (displayMode.value === 'domain') {
    displayMode.value = 'count'
    applyChars(TEN_THOUSAND_CHARS)
    liveAnnouncement.value = '已临时拨回 10,000，3 秒后自动复位为 10k.ren'
    autoRevertTimer = window.setTimeout(() => {
      displayMode.value = 'domain'
      applyChars(DOMAIN_CHARS)
      autoRevertTimer = null
    }, 3000)
  }
  else {
    displayMode.value = 'domain'
    applyChars(DOMAIN_CHARS)
    liveAnnouncement.value = '已恢复显示 10k.ren'
  }
}

function handleNavGuardClick() {
  guardActive.value = true
  guardMessage.value = '导航页施工中 · 尚未接通路由'
  liveAnnouncement.value = '10k 导航页正在施工中，尚未接通路由'
  scheduleTimer(() => {
    guardActive.value = false
  }, 420)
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
    applyChars(DOMAIN_CHARS)
    isSettled.value = true
    return
  }

  isSettled.value = false
  slots.value.forEach((slot, idx) => {
    slot.char = SEQUENCE_FRAMES[0]![idx] ?? ' '
  })

  scheduleTimer(() => {
    applyChars(SEQUENCE_FRAMES[1]!)
  }, 190)

  scheduleTimer(() => {
    displayMode.value = 'count'
    applyChars(SEQUENCE_FRAMES[2]!)
  }, 540)

  scheduleTimer(() => {
    displayMode.value = 'domain'
    applyChars(SEQUENCE_FRAMES[3]!)
    isSettled.value = true
  }, 1020)
})

onBeforeUnmount(() => {
  clearAllTimers()
})
</script>

<template>
  <div class="chassis-root">
    <span class="sr-only" aria-live="polite">{{ liveAnnouncement }}</span>

    <div class="chassis-wrap">
      <!-- Main Industrial Instrument Chassis -->
      <div class="chassis-panel">
        <!-- Top Etched Nameplate Bar (~44px) -->
        <header class="chassis-topbar">
          <button
            type="button"
            class="topbar-brand"
            title="点击复制域名 https://10k.ren"
            @click="copyDomain"
          >
            <svg
              viewBox="0 0 20 20"
              class="size-4 shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7.25" />
              <line x1="10" y1="1.5" x2="10" y2="5.5" />
              <line x1="10" y1="14.5" x2="10" y2="18.5" />
              <line x1="1.5" y1="10" x2="5.5" y2="10" />
              <line x1="14.5" y1="10" x2="18.5" y2="10" />
              <circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none" />
            </svg>
            <span class="mono-label">10K.REN // DOMAIN INDEX</span>
            <span class="topbar-copy-chip" :class="{ 'is-copied': domainCopied }">
              <span v-if="domainCopied" class="led-dot led-vermilion" aria-hidden="true" />
              <span>{{ domainCopied ? 'COPIED ✓' : 'COPY' }}</span>
            </span>
          </button>

          <div class="topbar-owner" :class="{ 'is-count-mode': displayMode === 'count' }">
            <span
              class="led-dot" :class="displayMode === 'count' ? `led-vermilion` : `
                led-idle
              `" aria-hidden="true"
            />
            <span class="mono-label">OWNER · TENTH0USAND</span>
          </div>
        </header>

        <!-- Upper Stage (~58%): 7-Slot Mechanical Split-Flap Counter -->
        <section class="upper-stage" aria-label="10k.ren 机械域名计数器">
          <button
            type="button"
            class="counter-housing"
            :aria-label="displayMode === 'domain' ? '当前显示 10k.ren，点击临时拨回 10,000' : '当前显示 10,000，点击恢复 10k.ren'"
            @click="triggerDisplayToggle"
          >
            <div class="bezel-screws" aria-hidden="true">
              <span class="screw-head" />
              <span class="bezel-etched-tag">
                CH-MAIN · {{ displayMode === 'domain' ? 'DOMAIN LOCK' : 'TENTH0USAND' }}
              </span>
              <span class="screw-head" />
            </div>

            <div class="flap-grid" role="img" aria-label="10k.ren">
              <div
                v-for="(slot, index) in slots"
                :key="index"
                class="flap-slot"
                :class="{ 'is-sep': slot.isSeparator, 'is-blank': slot.char === ' ' }"
              >
                <div
                  :key="slot.flipKey"
                  class="flap-card"
                  :style="{ animationDelay: `${index * 22}ms` }"
                >
                  <div class="flap-half flap-top">
                    <span class="flap-glyph">{{ slot.char === ' ' ? '\u00A0' : slot.char }}</span>
                  </div>
                  <div class="flap-half flap-bottom">
                    <span class="flap-glyph">{{ slot.char === ' ' ? '\u00A0' : slot.char }}</span>
                  </div>
                  <div class="flap-hinge" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div class="bezel-footer-strip">
              <span class="bezel-hint">
                {{ displayMode === 'domain' ? 'CLICK TO ROLL 10,000' : 'ROLLING BACK TO 10k.ren' }}
              </span>
              <span class="bezel-mode-dots" aria-hidden="true">
                <span class="mode-dot" :class="{ 'is-active': displayMode === 'domain' }" />
                <span class="mode-dot" :class="{ 'is-active': displayMode === 'count' }" />
              </span>
            </div>
          </button>

          <p class="domain-caption">
            本页域名为 <strong class="caption-domain">10k.ren</strong> — Tenth0usand 的个人数字入口与常用路由面板
          </p>
        </section>

        <!-- Lower Stage (~42%): 4-Channel Rack Patchbay -->
        <section class="patchbay-grid" aria-label="快捷入口配线槽位">
          <!-- Slot 01: 10k 导航页 (WIP Guard Cover) -->
          <button
            type="button"
            class="rack-slot slot-wip"
            @click="handleNavGuardClick"
          >
            <div class="slot-header">
              <div class="slot-id-row">
                <span class="slot-num">01</span>
                <span
                  class="led-dot" :class="guardActive ? 'led-amber-bright' : `
                    led-amber
                  `" aria-hidden="true"
                />
              </div>
              <span class="slot-tag-wip">WIP</span>
            </div>

            <div class="slot-title-block">
              <div class="slot-engraved-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square">
                  <rect x="3" y="3" width="18" height="18" rx="1" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="9" x2="9" y2="21" />
                </svg>
              </div>
              <h2 class="slot-title">
                10k 导航页
              </h2>
            </div>

            <!-- Guard cover covers ONLY lower status/trigger bay so title remains readable -->
            <div class="wip-guard-cover" :class="{ 'is-lifted': guardActive }">
              <span class="guard-label">{{ guardMessage }}</span>
            </div>
          </button>

          <!-- Slot 02: 我的 Blog -->
          <a
            href="https://blog.10k.ren/"
            target="_blank"
            rel="noopener noreferrer"
            class="rack-slot slot-link"
          >
            <div class="slot-header">
              <div class="slot-id-row">
                <span class="slot-num">02</span>
                <span class="led-dot led-vermilion-hover" aria-hidden="true" />
              </div>
              <span class="slot-ext" aria-hidden="true">OPEN ↗</span>
            </div>

            <div class="slot-title-block">
              <div class="slot-engraved-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square">
                  <path d="M5 3h11l3 3v15H5z" />
                  <line x1="8.5" y1="10" x2="15.5" y2="10" />
                  <line x1="8.5" y1="14" x2="15.5" y2="14" />
                  <line x1="8.5" y1="18" x2="12.5" y2="18" />
                </svg>
              </div>
              <h2 class="slot-title">
                我的 Blog
              </h2>
            </div>

            <div class="slot-meta">
              <span class="slot-endpoint">blog.10k.ren</span>
              <span class="slot-desc">技术记录与日常随笔</span>
            </div>
          </a>

          <!-- Slot 03: Steam Profile -->
          <a
            href="https://steamcommunity.com/id/tenth0usand/"
            target="_blank"
            rel="noopener noreferrer"
            class="rack-slot slot-link"
          >
            <div class="slot-header">
              <div class="slot-id-row">
                <span class="slot-num">03</span>
                <span class="led-dot led-vermilion-hover" aria-hidden="true" />
              </div>
              <span class="slot-ext" aria-hidden="true">OPEN ↗</span>
            </div>

            <div class="slot-title-block">
              <div class="slot-engraved-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="size-5" fill="currentColor">
                  <path d="M11.98 2a10 10 0 0 0-9.8 8.05l5.3 2.19a2.84 2.84 0 0 1 1.6-.49l.13.01 2.36-3.42v-.05a3.78 3.78 0 1 1 3.78 3.78h-.09l-3.36 2.4c0 .04.01.09.01.14a2.84 2.84 0 0 1-5.62.58l-3.81-1.57A10 10 0 1 0 11.98 2Zm-3.6 15.17a2.14 2.14 0 0 0 2.79-1.15 2.13 2.13 0 0 0-1.15-2.79l-1.36-.56a1.61 1.61 0 0 1 2.09-.86 1.6 1.6 0 0 1 .86 2.09 1.61 1.61 0 0 1-.86.86l1.36.56a2.14 2.14 0 0 0-3.73 1.85Zm8.99-7.95a2.52 2.52 0 1 0-5.04 0 2.52 2.52 0 0 0 5.04 0Zm-4.4 0a1.89 1.89 0 1 1 3.78 0 1.89 1.89 0 0 1-3.78 0Z" />
                </svg>
              </div>
              <h2 class="slot-title">
                Steam Profile
              </h2>
            </div>

            <div class="slot-meta">
              <span class="slot-endpoint">id/tenth0usand</span>
              <span class="slot-desc">个人游戏库与动态主页</span>
            </div>
          </a>

          <!-- Slot 04: 我的邮箱 (Non-interactive wrapper with SIBLING <a> and <button>) -->
          <div class="rack-slot slot-mail-container">
            <a
              href="mailto:mail@10k.ren"
              class="mail-primary-zone"
              aria-label="发送邮件至 mail@10k.ren"
            >
              <div class="slot-header">
                <div class="slot-id-row">
                  <span class="slot-num">04</span>
                  <span class="led-dot led-vermilion-hover" aria-hidden="true" />
                </div>
                <span class="slot-ext" aria-hidden="true">MAIL ↗</span>
              </div>

              <div class="slot-title-block">
                <div class="slot-engraved-mark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square">
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <path d="M3.5 6.5 12 13l8.5-6.5" />
                  </svg>
                </div>
                <h2 class="slot-title">
                  我的邮箱
                </h2>
              </div>

              <div class="mail-address-row">
                <span class="slot-endpoint mail-endpoint-link">mail@10k.ren</span>
              </div>
            </a>

            <div class="mail-copy-bar">
              <button
                type="button"
                class="mail-copy-btn"
                :class="{ 'is-copied': emailCopied }"
                @click="copyEmail"
              >
                <span
                  class="led-dot"
                  :class="emailCopied ? 'led-vermilion' : 'led-idle'"
                  aria-hidden="true"
                />
                <span>{{ emailCopied ? 'COPIED ✓' : 'COPY ADDRESS' }}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- Exterior Recessed Footer -->
      <footer class="exterior-footer">
        <span class="footer-copy">© {{ new Date().getFullYear() }} 10k.ren</span>
        <NuxtLink
          to="/dashboard"
          class="dashboard-nameplate"
          title="前往后台仪表盘 (10k.ren/dashboard)"
        >
          <span>SVC // /dashboard</span>
          <span aria-hidden="true">↗</span>
        </NuxtLink>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Hard-isolated warm stone-gray industrial palette (immune to global .dark) */
.chassis-root {
  --bg-desk: #eae6df;
  --bg-panel: #f2efe9;
  --bg-slot-hover: #ebe7df;
  --hairline: #cfc9be;
  --hairline-strong: #b9b1a4;
  --ink-primary: #1a1a19;
  --ink-secondary: #6e6a63;
  --bezel-bg: #18191b;
  --flap-top: #232529;
  --flap-bottom: #1d1f23;
  --flap-hinge: #0c0d0f;
  --ink-ivory: #f5f2eb;
  --signal-vermilion: #d9411e;
  --signal-amber: #c27d1a;

  min-height: 100svh;
  width: 100%;
  background-color: var(--bg-desk);
  color: var(--ink-primary);
  font-family:
    'IBM Plex Sans',
    -apple-system,
    BlinkMacSystemFont,
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(14px, 2.8vw, 36px);
  box-sizing: border-box;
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

.chassis-wrap {
  width: 100%;
  max-width: 1120px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chassis-panel {
  background-color: var(--bg-panel);
  border: 1px solid var(--hairline-strong);
  border-radius: 4px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.7) inset,
    0 14px 32px -24px rgba(26, 26, 25, 0.25);
  overflow: hidden;
}

.mono-label {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Top Nameplate Bar */
.chassis-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 44px;
  padding: 8px 18px;
  border-bottom: 1px solid var(--hairline);
}

.topbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink-primary);
  background: transparent;
  border: none;
  padding: 4px 0;
  cursor: pointer;
}

.topbar-brand:hover .topbar-copy-chip,
.topbar-brand:focus-visible .topbar-copy-chip {
  border-color: var(--ink-primary);
  color: var(--ink-primary);
}

.topbar-copy-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 2px 7px;
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  color: var(--ink-secondary);
  transition:
    border-color 160ms ease,
    color 160ms ease,
    background-color 160ms ease;
}

.topbar-copy-chip.is-copied {
  background-color: var(--bezel-bg);
  border-color: var(--bezel-bg);
  color: var(--ink-ivory);
}

.topbar-owner {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink-secondary);
  transition: color 180ms ease;
}

.topbar-owner.is-count-mode {
  color: var(--signal-vermilion);
}

/* LED Dots */
.led-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  flex-shrink: 0;
  transition:
    background-color 180ms ease,
    box-shadow 180ms ease;
}

.led-idle {
  background-color: #b7b0a3;
}

.led-vermilion {
  background-color: var(--signal-vermilion);
  box-shadow: 0 0 8px rgba(217, 65, 30, 0.55);
}

.led-amber {
  background-color: var(--signal-amber);
}

.led-amber-bright {
  background-color: #e0911e;
  box-shadow: 0 0 8px rgba(194, 125, 26, 0.6);
}

/* Upper Stage (~58%) */
.upper-stage {
  padding: clamp(24px, 4.6vw, 56px) clamp(12px, 4vw, 48px) clamp(22px, 3.6vw, 42px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  border-bottom: 1px solid var(--hairline);
}

.counter-housing {
  width: 100%;
  max-width: 760px;
  background-color: var(--bezel-bg);
  border: 1px solid #0e0f11;
  border-radius: 6px;
  padding: clamp(10px, 1.8vw, 16px) clamp(8px, 2vw, 20px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.08) inset,
    0 12px 28px -18px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  text-align: left;
  transition: transform 140ms ease;
}

.counter-housing:active {
  transform: translateY(1px);
}

.bezel-screws {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.screw-head {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: #2f3238;
  border: 1px solid #0e0f11;
}

.bezel-etched-tag {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #8c8982;
}

/* 3 + 0.48fr + 3 7-Slot Grid */
.flap-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) 0.48fr repeat(3, minmax(0, 1fr));
  gap: clamp(3px, 1vw, 10px);
  width: 100%;
}

.flap-slot {
  position: relative;
  perspective: 680px;
}

.flap-card {
  position: relative;
  width: 100%;
  height: clamp(66px, 12vw, 122px);
  border-radius: 3px;
  border: 1px solid #0e0f11;
  overflow: hidden;
  background-color: var(--flap-bottom);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.45);
  animation: flapSnap 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
  transform-origin: center center;
}

.flap-slot.is-sep .flap-card {
  background-color: #16171a;
}

.flap-half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.flap-top {
  top: 0;
  align-items: flex-end;
  background: linear-gradient(180deg, #27292e 0%, var(--flap-top) 100%);
}

.flap-bottom {
  bottom: 0;
  align-items: flex-start;
  background: linear-gradient(180deg, #191b1f 0%, var(--flap-bottom) 35%);
}

.flap-glyph {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(1.75rem, 7.2vw, 5.2rem);
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: var(--ink-ivory);
  user-select: none;
}

.flap-top .flap-glyph {
  transform: translateY(50%);
}

.flap-bottom .flap-glyph {
  transform: translateY(-50%);
}

.flap-hinge {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background-color: rgba(12, 13, 15, 0.72);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
}

.bezel-footer-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}

.bezel-hint {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  color: #7c7972;
}

.bezel-mode-dots {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mode-dot {
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background-color: #3a3d45;
}

.mode-dot.is-active {
  background-color: var(--signal-vermilion);
}

.domain-caption {
  margin: 0;
  text-align: center;
  font-size: 14px;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.caption-domain {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 700;
  color: var(--ink-primary);
}

/* Lower Stage: 4-Channel Rack Patchbay (Unified top-aligned icon + title baseline) */
.patchbay-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.rack-slot {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 218px;
  padding: 20px;
  background-color: var(--bg-panel);
  border: none;
  border-right: 1px solid var(--hairline);
  text-align: left;
  color: var(--ink-primary);
  text-decoration: none;
  transition:
    background-color 160ms ease,
    transform 120ms ease;
}

.rack-slot:last-child {
  border-right: none;
}

.slot-link {
  cursor: pointer;
}

.slot-link:hover {
  background-color: var(--bg-slot-hover);
}

.slot-link:active {
  transform: translateY(2px);
}

.slot-link:hover .led-vermilion-hover,
.mail-primary-zone:hover .led-vermilion-hover {
  background-color: var(--signal-vermilion);
  box-shadow: 0 0 8px rgba(217, 65, 30, 0.55);
}

.led-vermilion-hover {
  background-color: #b7b0a3;
}

.slot-link:hover .slot-ext,
.mail-primary-zone:hover .slot-ext {
  color: var(--signal-vermilion);
}

.slot-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 22px;
}

.slot-id-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.slot-num {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-secondary);
}

.slot-ext {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
  transition: color 160ms ease;
}

.slot-tag-wip {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 1px 6px;
  border: 1px solid rgba(194, 125, 26, 0.45);
  border-radius: 2px;
  color: #935b0d;
  background-color: rgba(194, 125, 26, 0.1);
}

/* All 4 slots share identical 24px top offset after slot-header -> same baseline */
.slot-title-block {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Etched flush hardware marking (replaces generic rounded UI library box) */
.slot-engraved-mark {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  width: 24px;
  height: 24px;
  color: var(--ink-primary);
}

.slot-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--ink-primary);
}

.slot-meta {
  margin-top: auto;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.slot-endpoint {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-primary);
  word-break: break-all;
}

.slot-desc {
  font-size: 13px;
  line-height: 1.45;
  color: var(--ink-secondary);
}

/* Slot 01 Diagonal Guard Cover (covers lower status bay only) */
.slot-wip {
  cursor: pointer;
}

.slot-wip:hover {
  background-color: #eeeadf;
}

.wip-guard-cover {
  margin-top: auto;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid rgba(194, 125, 26, 0.45);
  border-radius: 2px;
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(194, 125, 26, 0.14),
    rgba(194, 125, 26, 0.14) 6px,
    rgba(242, 239, 233, 0.7) 6px,
    rgba(242, 239, 233, 0.7) 12px
  );
  transition:
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms ease;
}

.wip-guard-cover.is-lifted {
  transform: translateY(-8px);
  border-color: var(--signal-amber);
}

.guard-label {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #7c4d08;
}

/* Slot 04 Sibling Layout for Mail (zero extra wrapper padding, identical baseline) */
.rack-slot.slot-mail-container {
  padding: 0;
}

.mail-primary-zone {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 20px 20px 10px;
  text-decoration: none;
  color: var(--ink-primary);
  transition: background-color 160ms ease;
}

.mail-primary-zone:hover {
  background-color: var(--bg-slot-hover);
}

.mail-primary-zone:hover .mail-endpoint-link {
  text-decoration: underline;
  text-decoration-color: var(--signal-vermilion);
  text-underline-offset: 4px;
}

.mail-address-row {
  margin-top: auto;
  padding-top: 16px;
}

.mail-copy-bar {
  padding: 10px 20px 20px;
  border-top: 1px dashed var(--hairline);
}

.mail-copy-btn {
  width: 100%;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  background-color: #ebe7df;
  color: var(--ink-primary);
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    color 150ms ease,
    border-color 150ms ease,
    transform 100ms ease;
}

.mail-copy-btn:hover {
  border-color: var(--ink-primary);
  background-color: #e4dfd5;
}

.mail-copy-btn:active {
  transform: translateY(1px);
}

.mail-copy-btn.is-copied {
  background-color: var(--bezel-bg);
  border-color: var(--bezel-bg);
  color: var(--ink-ivory);
}

/* Discreet Exterior Footer */
.exterior-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 4px;
}

.footer-copy {
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--ink-secondary);
}

.dashboard-nameplate {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 4px 10px;
  border: 1px solid var(--hairline);
  border-radius: 3px;
  background-color: rgba(242, 239, 233, 0.55);
  color: rgba(26, 26, 25, 0.58);
  font-family: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-decoration: none;
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;
}

.dashboard-nameplate:hover,
.dashboard-nameplate:focus-visible {
  color: var(--ink-primary);
  border-color: var(--hairline-strong);
  background-color: var(--bg-panel);
}

@keyframes flapSnap {
  0% {
    transform: rotateX(-78deg);
  }
  72% {
    transform: rotateX(7deg);
  }
  100% {
    transform: rotateX(0deg);
  }
}

/* Tablet & 200% zoom (640px - 959px): crisp 2x2 grid */
@media (max-width: 959px) {
  .patchbay-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .rack-slot {
    min-height: 184px;
    border-bottom: 1px solid var(--hairline);
  }

  .rack-slot:nth-child(2n) {
    border-right: none;
  }

  .rack-slot:nth-last-child(-n + 2) {
    border-bottom: none;
  }
}

/* Mobile (< 640px): stacked vertical rack strips, identical padding, continuous 1px dividers */
@media (max-width: 639px) {
  .chassis-root {
    padding: 12px 10px;
  }

  .chassis-topbar {
    padding: 8px 14px;
  }

  .topbar-owner {
    display: none;
  }

  .upper-stage {
    padding: 20px 10px 18px;
    gap: 14px;
  }

  .counter-housing {
    padding: 10px 8px;
  }

  .patchbay-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .patchbay-grid > .rack-slot {
    min-height: 0;
    padding: 16px;
    border-right: none;
  }

  .patchbay-grid > .rack-slot.slot-mail-container {
    padding: 0;
  }

  .patchbay-grid > .rack-slot:not(:last-child) {
    border-bottom: 1px solid var(--hairline);
  }

  .patchbay-grid > .rack-slot:last-child {
    border-bottom: none;
  }

  .slot-title-block {
    margin-top: 16px;
    gap: 8px;
  }

  .slot-meta {
    padding-top: 14px;
  }

  .wip-guard-cover {
    margin-top: 14px;
  }

  .mail-primary-zone {
    padding: 16px 16px 10px;
  }

  .mail-address-row {
    padding-top: 12px;
  }

  .mail-copy-bar {
    padding: 10px 16px 16px;
  }

  .mail-copy-btn {
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flap-card,
  .wip-guard-cover,
  .counter-housing,
  .rack-slot {
    animation: none !important;
    transition: none !important;
  }
}
</style>
