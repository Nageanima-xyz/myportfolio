import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          $sm: 640px;
          $md: 768px;
          $lg: 1024px;
          @mixin sm { @media (max-width: $sm) { @content; } }
          @mixin md { @media (max-width: $md) { @content; } }
          @mixin lg { @media (max-width: $lg) { @content; } }
        `
      }
    }
  }
})
