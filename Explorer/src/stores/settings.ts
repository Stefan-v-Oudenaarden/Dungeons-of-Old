import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore(
  'settings',
  () => {
    const theme = ref<'light' | 'dark'>('dark')
    const fontSize = ref(16)
    const soundEnabled = ref(true)

    return { theme, fontSize, soundEnabled }
  },
  { persist: true },
)
