<template>
  <AppNav />
  <main>
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <AdvantagesSection />
    <ContactsSection />
  </main>
  <AppFooter />
</template>

<script setup>
import AppNav from './components/AppNav.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import AdvantagesSection from './components/AdvantagesSection.vue'
import ContactsSection from './components/ContactsSection.vue'
import AppFooter from './components/AppFooter.vue'
</script>
