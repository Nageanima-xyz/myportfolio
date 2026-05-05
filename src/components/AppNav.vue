<template>
  <nav :class="{ scrolled: isScrolled }">
    <a href="#hero" class="logo" aria-label="Home">
      <img :src="starsImg" alt="" class="logo-img" />
    </a>

    <ul class="links" :class="{ open: menuOpen }">
      <li v-for="item in navItems" :key="item.id">
        <a :href="`#${item.id}`" @click="menuOpen = false">{{ t(item.key) }}</a>
      </li>
    </ul>

    <div class="nav-end">
      <a href="#contacts" class="btn-gradient nav-cta">{{ t('nav.contact') }}</a>
      <button
        class="hamburger"
        :class="{ open: menuOpen }"
        @click="menuOpen = !menuOpen"
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import starsImg from '@/assets/Star.png'

const { t } = useI18n()
const isScrolled = ref(false)
const menuOpen = ref(false)

const navItems = [
  { id: 'about',      key: 'nav.about' },
  { id: 'services',   key: 'nav.services' },
  { id: 'advantages', key: 'nav.advantages' },
]

function onScroll() { isScrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style lang="scss" scoped>
nav {
  position: fixed;
  inset: 0 0 auto 0;
  height: var(--nav-h);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--px);
  transition: background 0.3s, border-color 0.3s;
  border-bottom: 1px solid transparent;

  &.scrolled {
    background: var(--nav-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-color: var(--nav-border);
  }
}

.logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.logo-img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  transition: box-shadow 0.22s, transform 0.22s;

  &:hover {
    box-shadow: 0 0 0 2px var(--accent);
    transform: scale(1.06);
  }
}

.links {
  display: flex;
  align-items: center;
  gap: 36px;

  a {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-muted);
    transition: color 0.2s;
    &:hover { color: var(--text); }
  }
}

.nav-end {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-cta {
  padding: 9px 22px;
  font-size: 14px;
  margin-left: 6px;

  @include md { display: none; }
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 6px;

  span {
    display: block;
    width: 22px;
    height: 2px;
    background: var(--text-soft);
    border-radius: 2px;
    transition: all 0.28s;
  }

  &.open {
    span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    span:nth-child(2) { opacity: 0; }
    span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  }
}

@include md {
  .links {
    display: none;
    position: fixed;
    top: var(--nav-h);
    inset-inline: 0;
    background: var(--mobile-menu-bg);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--nav-border);
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    padding: 8px 0 20px;

    &.open { display: flex; }

    a {
      width: 100%;
      padding: 14px var(--px);
      font-size: 16px;
    }
  }

  .nav-end :not(.hamburger) { display: none; }
  .hamburger { display: flex; }
}
</style>
