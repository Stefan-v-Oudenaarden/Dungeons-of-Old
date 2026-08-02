import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/inter'
import '@fontsource-variable/source-serif-4'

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

app.mount('#app')
