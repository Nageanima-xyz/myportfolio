<template>
  <section id="services">
    <div class="head fi">
      <span class="sec-label">{{ t('services.label') }}</span>
      <h2 class="sec-title">{{ t('services.title') }}</h2>
      <p class="desc">{{ t('services.desc') }}</p>
    </div>

    <div class="grid">
      <div v-for="(item, i) in items" :key="i" class="card fi" :style="`transition-delay: ${i * 0.08}s`">
        <div class="card-icon"><AppIcon :name="item.icon" :size="24" /></div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <ul>
          <li v-for="f in item.features" :key="f">{{ f }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReveal } from '@/composables/useReveal'
import AppIcon from '@/components/AppIcon.vue'

const { t, tm } = useI18n()
useReveal()

const items = computed(() => tm('services.items'))
</script>

<style lang="scss" scoped>
.head {
  margin-bottom: 56px;

  .desc {
    font-size: 16px;
    color: var(--text-muted);
    max-width: 520px;
    margin-top: 14px;
    line-height: 1.7;
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 36px 30px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    border: 1px solid transparent;
    background: var(--gradient) border-box;
    -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover {
    transform: translateY(-5px);
    background: var(--surface-h);
    box-shadow: var(--shadow-hover);

    &::after { opacity: 1; }
  }

  h3 {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-bottom: 10px;
    color: var(--text);
  }

  > p {
    font-size: 14px;
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 22px;
  }

  ul li {
    font-size: 13px;
    color: var(--text-muted);
    padding: 7px 0;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 9px;

    &:last-child { border: none; }

    &::before {
      content: '';
      width: 5px;
      height: 5px;
      background: var(--gradient);
      border-radius: 50%;
      flex-shrink: 0;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
    }
  }
}

.card-icon {
  width: 52px;
  height: 52px;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-text);
  margin-bottom: 22px;
}

@include lg {
  .grid { grid-template-columns: 1fr 1fr; }
}

@include md {
  .grid { grid-template-columns: 1fr; }
}
</style>
