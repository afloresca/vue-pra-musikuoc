import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'  //this would be the angel guard.

import './styles/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import router from './routes'
import App from './App.vue'

const pinia = createPinia()  //to store token, basically, for authentication purposes


//this guard it is for authentication, it checks if the route requires auth and if the user has a token
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.token) {
    return { 
      name: 'login',
      query: { redirect: to.fullPath } //we need to know where to redirect after login
     }
  }
})

createApp(App)
  .use(pinia)
  .use(router)
  .mount('#app')
