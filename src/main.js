import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import en from './i18n/en'
import './styles/main.scss'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  messages: { en },
})

createApp(App).use(i18n).mount('#app')
