// This is the authentication store for managing user token
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {
      id: null,
      username: null,
      name: null,
      surname: null,
      bio: null,
      profileImg: null,
      registrationDate: null
    },
    token: null
  }),
  actions: {
    logout() {
      this.$reset()
    }
  }
})