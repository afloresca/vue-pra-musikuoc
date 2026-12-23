import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createWebHistory, createRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'  //this would be the angel guard.

import './styles/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import App from './App.vue'

const pinia = createPinia()  //to store token, basically, for authentication purposes

//now routes, except login, all require authentication
const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('./components/login.vue')
  },
  {
    path: '/',
    name: 'home',
    component: () => import('./components/home.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/feed',
    name: 'feed',
    component: () => import('./components/feed.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/playlists',
    name: 'playlists',
    component: () => import('./components/playlists.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/playlist/:id',
    name: 'playlistDetail',
    component: () => import('./components/playlistDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('./components/profile.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/song/:id',
    name: 'song',
    component: () => import('./components/song.vue'),
    meta: { requiresAuth: true }
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes
})


//this guard it is for authentication, it checks if the route requires auth and if the user has a token
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.token) {
    return { name: 'login' }
  }
})

createApp(App)
  .use(pinia)
  .use(router)
  .mount('#app')
