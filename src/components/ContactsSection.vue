<template>
  <section id="contacts">
    <div class="head fi">
      <span class="sec-label">{{ t('contacts.label') }}</span>
      <h2 class="sec-title">{{ t('contacts.title') }}</h2>
      <p class="desc">{{ t('contacts.desc') }}</p>
    </div>

    <div class="cards fi" style="transition-delay: 0.1s">
      <component
        :is="c.href ? 'a' : 'div'"
        v-for="c in CONTACTS"
        :key="c.label"
        :href="c.href || undefined"
        target="_blank"
        rel="noopener"
        class="card"
        :style="`--brand: ${c.color}`"
      >
        <div class="card-glow" />
        <div class="card-shine" />
        <div class="c-icon">
          <div class="c-icon-halo" />
          <span class="svg-wrap" v-html="iconMap[c.label]" />
        </div>
        <div class="c-body">
          <strong>{{ c.label }}</strong>
          <span>{{ c.value }}</span>
        </div>
        <div class="c-arrow">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10H16M11 5L16 10L11 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </component>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useReveal } from '@/composables/useReveal'
import { CONTACTS } from '@/config'
import discordSvg  from '@/assets/discord.svg?raw'
import telegramSvg from '@/assets/telegram.svg?raw'

const { t } = useI18n()
useReveal()

const iconMap = {
  Discord:  discordSvg,
  Telegram: telegramSvg,
}
</script>

<style lang="scss" scoped>
.desc {
  font-size: 16px;
  color: var(--text-muted);
  margin-top: 14px;
  line-height: 1.7;
  max-width: 500px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 52px;
}

/* ── pulsing glow keyframes ── */
@keyframes brand-glow {
  0%, 100% {
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--brand) 18%, transparent),
      0 4px 20px rgba(0, 0, 0, 0.38),
      0 0 18px color-mix(in srgb, var(--brand) 14%, transparent);
    border-color: color-mix(in srgb, var(--brand) 30%, transparent);
  }
  50% {
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--brand) 28%, transparent),
      0 4px 24px rgba(0, 0, 0, 0.42),
      0 0 55px color-mix(in srgb, var(--brand) 44%, transparent),
      0 0 95px color-mix(in srgb, var(--brand) 18%, transparent);
    border-color: color-mix(in srgb, var(--brand) 68%, transparent);
  }
}

@keyframes glow-throb {
  0%, 100% { opacity: 0.07; transform: translateY(-50%) scale(0.85); }
  50%       { opacity: 0.24; transform: translateY(-50%) scale(1.12); }
}

.card {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 26px 28px;
  border-radius: var(--radius);
  color: var(--text);
  text-decoration: none;

  background:
    radial-gradient(ellipse 90% 130% at 0% 50%,
      color-mix(in srgb, var(--brand) 17%, transparent) 0%,
      transparent 65%),
    var(--bg-2);

  border: 1px solid color-mix(in srgb, var(--brand) 30%, transparent);

  animation: brand-glow 2.8s ease-in-out infinite;

  transition:
    transform 0.32s cubic-bezier(0.34, 1.46, 0.64, 1),
    border-color 0.28s ease,
    box-shadow 0.28s ease;

  &:nth-child(2) {
    animation-delay: -1.4s;
    .card-glow { animation-delay: -1.4s; }
  }

  &:hover {
    transform: translateY(-7px);
    border-color: color-mix(in srgb, var(--brand) 80%, transparent);

    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--brand) 38%, transparent),
      0 22px 56px rgba(0, 0, 0, 0.52),
      0 0 70px color-mix(in srgb, var(--brand) 55%, transparent),
      0 0 120px color-mix(in srgb, var(--brand) 25%, transparent);

    .card-shine { animation: shine-sweep 0.55s ease forwards; }

    .c-icon {
      border-color: color-mix(in srgb, var(--brand) 55%, transparent);
      box-shadow:
        inset 0 1px 0 color-mix(in srgb, var(--brand) 30%, transparent),
        0 0 28px color-mix(in srgb, var(--brand) 45%, transparent);
    }

    .c-icon-halo { opacity: 1; transform: scale(1.15); }

    .c-arrow {
      opacity: 1;
      transform: translateX(0);
      color: var(--brand);
    }
  }
}

/* inner glow blob (clipped by overflow:hidden — атмосфера внутри) */
.card-glow {
  position: absolute;
  width: 120px;
  height: 120px;
  left: -8px;
  top: 50%;
  transform: translateY(-50%) scale(0.85);
  border-radius: 50%;
  background: var(--brand);
  filter: blur(40px);
  opacity: 0.07;
  animation: glow-throb 2.8s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
}

/* контент поверх blob */
.c-icon, .c-body, .c-arrow, .card-shine { position: relative; z-index: 1; }

/* shine sweep */
.card-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    108deg,
    transparent 25%,
    rgba(255, 255, 255, 0.055) 50%,
    transparent 75%
  );
  transform: translateX(-120%);
  pointer-events: none;
  z-index: 2;
}

@keyframes shine-sweep {
  from { transform: translateX(-120%); }
  to   { transform: translateX(160%);  }
}

/* icon box */
.c-icon {
  position: relative;
  flex-shrink: 0;
  width: 66px;
  height: 66px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--brand) 14%, var(--bg));
  border: 1px solid color-mix(in srgb, var(--brand) 28%, transparent);
  color: var(--brand);
  transition: border-color 0.28s, box-shadow 0.28s;

  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--brand) 18%, transparent);
}

/* ambient halo behind icon */
.c-icon-halo {
  position: absolute;
  inset: -6px;
  border-radius: 22px;
  background: radial-gradient(circle, color-mix(in srgb, var(--brand) 35%, transparent) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.35s ease, transform 0.35s ease;
  pointer-events: none;
  z-index: -1;
}

.svg-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;

  :deep(svg) {
    width: 32px;
    height: 32px;
    fill: none;
  }

  :deep(svg path),
  :deep(svg .c),
  :deep(svg .cls-1) {
    stroke: currentColor;
    stroke-width: 1.7;
  }
}

/* text content */
.c-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 21px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    display: block;
  }

  span {
    font-size: 14px;
    color: var(--brand);
    opacity: 0.75;
    font-family: var(--font-mono);
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

/* arrow */
.c-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  color: color-mix(in srgb, var(--brand) 45%, var(--text-muted));
  opacity: 0.4;
  transform: translateX(-5px);
  transition: opacity 0.26s, transform 0.26s, color 0.26s;
}

@include sm {
  .cards { grid-template-columns: 1fr; }

  .card { padding: 22px 20px; gap: 16px; }

  .c-icon { width: 56px; height: 56px; border-radius: 15px; }
}
</style>
