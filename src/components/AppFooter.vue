<template>
  <footer>
    <a href="#hero" class="logo" aria-label="Home">
      <img :src="starsImg" alt="" class="logo-img" />
    </a>
    <span class="role">{{ t('footer.role') }}</span>
    <span class="copy">&copy; {{ year }}</span>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import starsImg from '@/assets/Star.png'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<style lang="scss" scoped>
footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--border);
  padding: 28px var(--px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  background: var(--bg);
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  opacity: 0.7;
  transition: opacity 0.2s;

  &:hover { opacity: 1; }
}

.role, .copy {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
}

@include sm {
  footer { justify-content: center; text-align: center; gap: 10px; }
}
</style>
