// This is the authentication store for managing user token
import { defineStore } from 'pinia'

export const songQueueStore = defineStore('songQueue', {
  state: () => ({
    queue: [],
    currentIndex: null
  })
})