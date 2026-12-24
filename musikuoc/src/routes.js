import { createWebHistory, createRouter } from 'vue-router'
//now routes, except login, all require authentication
const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('./views/login.vue')
  },
  {
    path: '/',
    name: 'home',
    component: () => import('./views/home.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/feed',
    name: 'feed',
    component: () => import('./views/feed.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/playlists',
    name: 'playlists',
    component: () => import('./views/playlists.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/playlist/:id',
    name: 'playlistDetail',
    component: () => import('./views/playlistDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('./views/profile.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/song/:id',
    name: 'song',
    component: () => import('./views/song.vue'),
    meta: { requiresAuth: true }
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router