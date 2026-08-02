import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../ui/views/HomeView.vue'
import GameView from '../ui/views/GameView.vue'

// Hash history: GitHub Pages serves static files only, no SPA rewrite.
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/play', name: 'play', component: GameView },
  ],
})

export default router
