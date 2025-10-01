import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Skills from '../views/SkillsView.vue'  // ← Cambiado de Skills.vue a SkillsView.vue
import Badges from '../views/BadgesView.vue'  // ← Cambiado de Badges.vue a BadgesView.vue

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/skills',
      name: 'skills',
      component: Skills
    },
    {
      path: '/badges',
      name: 'badges',
      component: Badges
    }
  ]
})

export default router