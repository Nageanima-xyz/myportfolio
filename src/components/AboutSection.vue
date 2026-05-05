<template>
  <section id="about" class="alt">
    <span class="sec-label fi">{{ t('about.label') }}</span>
    <div class="grid">
      <div class="text-col">
        <h2 class="sec-title fi" style="transition-delay: 0.05s; margin-bottom: 28px;">
          {{ t('about.title') }}
        </h2>
        <p class="fi" style="transition-delay: 0.1s">{{ t('about.p1') }}</p>
        <p class="fi" style="transition-delay: 0.15s">{{ t('about.p2') }}</p>
        <p class="fi" style="transition-delay: 0.2s">{{ t('about.p3') }}</p>
      </div>

      <div class="skills-col fi" style="transition-delay: 0.15s">
        <span class="sec-label">{{ t('about.stackLabel') }}</span>
        <div class="skill-grid">
          <div v-for="skill in SKILLS" :key="skill" class="skill-chip">
            <span class="chip-dot" />
            {{ skill }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useReveal } from '@/composables/useReveal'
import { SKILLS } from '@/config'

const { t } = useI18n()
useReveal()
</script>

<style lang="scss" scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 72px;
  align-items: start;
  margin-top: 40px;
}

.text-col {
  p {
    font-size: 16px;
    color: var(--text-soft);
    line-height: 1.82;
    margin-bottom: 18px;

    &:last-child { margin-bottom: 0; }
  }
}

.skills-col .sec-label { margin-bottom: 20px; }

.skill-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.skill-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 15px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-soft);
  transition: all 0.22s;

  &:hover {
    border-color: var(--border-accent);
    color: var(--text);
    background: var(--accent-dim);
  }
}

.chip-dot {
  width: 6px;
  height: 6px;
  background: var(--gradient);
  border-radius: 50%;
  flex-shrink: 0;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
}

@include lg {
  .grid { grid-template-columns: 1fr; gap: 52px; }
}

@include sm {
  .skill-grid { grid-template-columns: 1fr; }
}
</style>
