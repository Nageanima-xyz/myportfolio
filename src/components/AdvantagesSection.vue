<template>
  <section id="advantages">
    <div class="fi">
      <span class="sec-label">{{ t('advantages.label') }}</span>
      <h2 class="sec-title">{{ t('advantages.title') }}</h2>
    </div>

    <div class="grid">
      <div
        v-for="(item, i) in items"
        :key="item.num"
        class="card fi"
        :style="`transition-delay: ${i * 0.1}s`"
      >
        <div class="num gradient-text">{{ item.num }}</div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReveal } from '@/composables/useReveal'

const { t, tm } = useI18n()
useReveal()

const items = computed(() => tm('advantages.items'))
</script>

<style lang="scss" scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 52px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 32px;
  position: relative;
  overflow: hidden;
  transition: all 0.28s;

  &:hover {
    border-color: var(--border-accent);
    background: var(--surface-h);
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
  }
}

.num {
  font-family: var(--font-display);
  font-size: 72px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
  opacity: 0.5;
  margin-bottom: 20px;
  display: block;
}

h3 {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  margin-bottom: 10px;
}

p {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.7;
}

@include lg {
  .grid { grid-template-columns: 1fr 1fr; }
}

@include md {
  .grid { grid-template-columns: 1fr; }
}
</style>
