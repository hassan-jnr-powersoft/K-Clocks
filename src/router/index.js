import { createRouter, createWebHistory } from 'vue-router'
// Import Pages Of My Layout
import HeaderPage from '../pages/HeaderPage.vue';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'Home',
      component: HeaderPage
    },
  ],
})

export default router
