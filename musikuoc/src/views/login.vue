<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '../stores/auth'
  import { userLogin } from '../client/api'

  const authStore = useAuthStore()
  const router = useRouter()

  let username = ref('')
  let password = ref('')
  let error = ref('')
  let isLoading = ref(false)

  async function login() {
    isLoading.value = true
    error.value = ''
    try {
      const data = await userLogin(username.value, password.value)
      // Check if the response contains the necessary data
      if (!data.user || !data.token) {
        throw new Error('Invalid login response')
      }
      authStore.user = data.user
      authStore.token = data.token
      // Redirect to the original page after login, if any, or to the home page otherwise
      const redirect = router.currentRoute.value.query.redirect || '/'
      router.push(redirect)
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }
</script>
<template>
  <div class="login">
    <h1>Login</h1>
    <form class="login__form" @submit.prevent="login">
      <input type="text" placeholder="Username" v-model="username" />
      <input type="password" placeholder="Password" v-model="password" />
      <!-- Display button, message if its logging in or error message if login fails -->
      <button class="btn" type="submit" :disabled="isLoading || !username || !password">{{ isLoading ? 'Logging in...' : 'Login' }}</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<style scoped> 
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60%;
  gap: 8px;
}

.login__form {
  display: grid;
  place-items: center;
  gap: 16px;
  width: 100%;
  max-width: 280px;
}
</style>