import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../ui/views/HomeView.vue'

// Hash history: GitHub Pages serves static files only, no SPA rewrite.
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', name: 'home', component: HomeView }],
})

export default router
