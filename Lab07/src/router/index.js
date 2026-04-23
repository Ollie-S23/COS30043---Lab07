import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/travel',
      name: 'travel',
      component: () => import('../components/Travel.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../components/About.vue'),
    },
  ],
})

export default router
