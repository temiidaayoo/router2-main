import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/comedia',
      name: 'comedia',
      component: () => import('../views/Comedia.vue'),
    },

    {
      path: '/drama',
      name: 'drama',
      component: () => import('../views/Drama.vue'),
    },

    {
      path: '/animacion',
      name: 'animacion',
      component: () => import('../views/Animacion.vue'),
    },

    {
      path: '/infoPeli/:id',
      name: 'infoPeli',
      component: () => import('../views/InfoPeli.vue'),
      props: true,
    },
  ],
})

export default router
