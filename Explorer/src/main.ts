import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/source-serif-4'
import '@fontsource/averia-serif-libre/700.css'
import '@fontsource/cormorant-unicase/700.css'
import '@fontsource-variable/literata'
import '@fontsource-variable/newsreader'

import './assets/styles/tailwind.css'
import './assets/styles/main.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import ui from '@nuxt/ui/vue-plugin'

import App from './App.vue'
import router from './router'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ui)

app.mount('#dungeon')
