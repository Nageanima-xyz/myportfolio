<template>
  <section id="hero">
    <div class="blob blob-1" aria-hidden="true" />
    <div class="blob blob-2" aria-hidden="true" />
    <div class="blob blob-3" aria-hidden="true" />

    <div class="hero-row">
      <div class="content">
        <div class="badge fi">
          <span class="badge-dot" />
          {{ t('hero.badge') }}
        </div>

        <h1 class="name fi" style="transition-delay: 0.1s">
          <span class="gradient-text">nageanima</span>
        </h1>

        <p class="tagline fi" style="transition-delay: 0.2s">
          {{ t('hero.tagline') }}
        </p>

        <div class="actions fi" style="transition-delay: 0.3s">
          <a href="#contacts" class="btn-gradient">{{ t('hero.cta') }}</a>
          
        </div>
      </div>

      <div class="hero-img-wrap" ref="wrapEl" aria-hidden="true">
        <div class="img-glow"    ref="glowEl" />
        <div class="img-ring r1" ref="ring1El" />
        <div class="img-ring r2" ref="ring2El" />
        <span class="float-dot fd1" ref="dot1El" />
        <span class="float-dot fd2" ref="dot2El" />
        <span class="float-dot fd3" ref="dot3El" />
        <img :src="heroImg" alt="nageanima" class="hero-img" ref="imgEl" />
      </div>
    </div>

    <div class="scroll-hint fi" style="transition-delay: 0.5s">
      <div class="scroll-track"><div class="scroll-bar" /></div>
      <span>{{ t('hero.scroll') }}</span>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReveal } from '@/composables/useReveal'
import { animate, createTimeline } from 'animejs'
import heroImg from '@/assets/hero.png'

const { t } = useI18n()
useReveal()

const wrapEl  = ref(null)
const imgEl   = ref(null)
const glowEl  = ref(null)
const ring1El = ref(null)
const ring2El = ref(null)
const dot1El  = ref(null)
const dot2El  = ref(null)
const dot3El  = ref(null)

onMounted(() => {
  // ── Entry timeline ──────────────────────────────────────────
  createTimeline({ defaults: { ease: 'outExpo' } })
    .add(glowEl.value,  { opacity: [0, 1], scale: [0.6, 1], duration: 900 }, 150)
    .add(wrapEl.value,  { opacity: [0, 1], scale: [0.75, 1], translateY: [50, 0], duration: 950 }, 200)
    .add(ring1El.value, { opacity: [0, 1], scale: [0.4, 1], duration: 700, ease: 'outBack(1.5)' }, 650)
    .add(ring2El.value, { opacity: [0, 1], scale: [0.4, 1], duration: 700, ease: 'outBack(1.3)' }, 800)
    .add([dot1El.value, dot2El.value, dot3El.value], { opacity: [0, 1], scale: [0, 1], duration: 500, ease: 'outBack(2)' }, 1000)

  // ── Continuous loops (start after entry settles) ────────────
  setTimeout(() => {
    // Levitation
    animate(wrapEl.value, {
      translateY: ['-16px', '16px'],
      duration: 3600,
      loop: true,
      alternate: true,
      ease: 'inOutSine',
    })

    // Glow breathe
    animate(glowEl.value, {
      scale: [0.88, 1.2],
      opacity: [0.55, 1],
      duration: 3000,
      loop: true,
      alternate: true,
      ease: 'inOutSine',
    })

    // Dots subtle pulse
    animate([dot1El.value, dot2El.value, dot3El.value], {
      scale: [1, 1.5],
      opacity: [0.8, 1],
      duration: 1800,
      loop: true,
      alternate: true,
      ease: 'inOutSine',
      delay: (_, i) => i * 400,
    })
  }, 1400)
})
</script>

<style lang="scss" scoped>
section {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: calc(var(--nav-h) + 80px);
  padding-bottom: 96px;
  padding-left: var(--px);
  padding-right: var(--px);
  overflow: hidden;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  will-change: transform;

  &-1 {
    width: 560px; height: 560px;
    background: var(--blob-1);
    top: -180px; right: -120px;
    animation: blobFloat1 12s ease-in-out infinite;
  }
  &-2 {
    width: 380px; height: 380px;
    background: var(--blob-2);
    bottom: -60px; left: 8%;
    animation: blobFloat2 14s ease-in-out infinite;
  }
  &-3 {
    width: 240px; height: 240px;
    background: var(--blob-3);
    top: 40%; left: 40%;
    animation: blobFloat3 9s ease-in-out infinite;
  }
}

@keyframes blobFloat1 {
  0%, 100% { transform: translate(0,0) scale(1); }
  40%       { transform: translate(-40px, 25px) scale(1.06); }
  70%       { transform: translate(20px, -18px) scale(0.94); }
}
@keyframes blobFloat2 {
  0%, 100% { transform: translate(0,0) scale(1); }
  35%       { transform: translate(50px, -35px) scale(1.08); }
  70%       { transform: translate(-25px, 20px) scale(0.93); }
}
@keyframes blobFloat3 {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.18); }
}

/* ── Layout ─────────────────────────────────────── */
.hero-row {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(260px, 35vw, 680px);
  align-items: center;
  gap: clamp(32px, 4vw, 80px);
  width: 100%;
}

.content {
  container-type: inline-size;
  min-width: 0;
  max-width: 820px;
}

/* ── Image block ─────────────────────────────────── */
.hero-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  opacity: 0; // anime handles reveal
  z-index:-1;
}

.img-glow {
  position: absolute;
  inset: -80px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(251,133,0,0.55) 0%, rgba(255,183,3,0.2) 50%, transparent 72%);
  pointer-events: none;
  opacity: 0;
}

.img-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;

  &.r1 {
    inset: -22px;
    border: 2px dashed rgba(251, 133, 0, 0.50);
    animation: spinCW 11s linear infinite;
  }
  &.r2 {
    inset: -46px;
    border: 1.5px dotted rgba(255, 183, 3, 0.30);
    animation: spinCCW 19s linear infinite;
  }
}

.float-dot {
  position: absolute;
  border-radius: 50%;
  background: #fb8500;
  box-shadow: 0 0 14px rgba(251, 133, 0, 0.9), 0 0 4px rgba(255,183,3,0.8);
  pointer-events: none;
  opacity: 0;

  &.fd1 { width: 11px; height: 11px; top: 8%;   right: -18px; }
  &.fd2 { width: 7px;  height: 7px;  bottom: 22%; left: -14px; }
  &.fd3 { width: 9px;  height: 9px;  top: 52%;  right: -28px; }
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
  box-shadow: var(--shadow-hover);
  animation: imgMorph 12s ease-in-out infinite;
  will-change: border-radius;
}

@keyframes spinCW  { to { transform: rotate(360deg); } }
@keyframes spinCCW { to { transform: rotate(-360deg); } }

@keyframes imgMorph {
  0%, 100% { border-radius: 50% 50% 50% 50%; }
  20%       { border-radius: 46% 54% 50% 52%; }
  40%       { border-radius: 54% 46% 52% 48%; }
  60%       { border-radius: 48% 52% 46% 54%; }
  80%       { border-radius: 52% 48% 54% 46%; }
}

/* ── Text elements ───────────────────────────────── */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  padding: 7px 16px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 32px;
  width: fit-content;
}

.badge-dot {
  width: 6px; height: 6px;
  background: var(--accent-text-2);
  border-radius: 50%;
  flex-shrink: 0;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.4; transform: scale(0.75); }
}

.name {
  font-family: var(--font-display);
  font-size: clamp(48px, 13cqw, 136px);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 0.9;
  margin-bottom: 28px;
}

.tagline {
  font-size: clamp(16px, 2.8cqw, 24px);
  color: var(--text-soft);
  font-weight: 300;
  line-height: 1.5;
  margin-bottom: 48px;
  white-space: pre-line;
  max-width: 560px;
}

.actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

/* ── Scroll hint ─────────────────────────────────── */
.scroll-hint {
  position: absolute;
  bottom: 40px; left: var(--px);
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.1em;
  z-index: 1;
}

.scroll-track {
  width: 48px; height: 1px;
  background: var(--border);
  position: relative;
  overflow: hidden;
}

.scroll-bar {
  position: absolute;
  top: 0; left: -100%;
  width: 100%; height: 100%;
  background: linear-gradient(90deg, transparent, var(--accent));
  animation: scan 2.4s ease-in-out infinite;
}

@keyframes scan {
  0%   { left: -100%; }
  100% { left:  100%; }
}

@include lg {
  .hero-row {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
  }
  .hero-img-wrap {
    width: clamp(240px, 50vw, 360px);
    height: clamp(240px, 50vw, 360px);
    align-self: center;
    aspect-ratio: unset;
  }
  .img-ring.r1 { inset: -14px; }
  .img-ring.r2 { inset: -28px; }
}

@include md {
  .hero-img-wrap {
    width: clamp(200px, 45vw, 300px);
    height: clamp(200px, 45vw, 300px);
  }
  .img-ring.r1 { inset: -12px; }
  .img-ring.r2 { inset: -22px; }
}

@include sm {
  section {
    padding-top: calc(var(--nav-h) + 48px);
    padding-bottom: 80px;
  }
  .scroll-hint { display: none; }
  .hero-img-wrap { display: none; }
  .name { font-size: clamp(48px, 14vw, 80px); }
}
</style>
