// This is the authentication store for managing user token
import { defineStore } from 'pinia'

export const songQueueStore = defineStore('songQueue', {
  state: () => ({
    queue: [],
    currentIndex: null,
    playbackRequested: false,
    isPlaying: false
  }),
  getters: {
    currentSong: (state) => state.queue[state.currentIndex] ?? null,
    hasNext: (state) => state.currentIndex !== null && state.currentIndex < state.queue.length - 1,
    hasPrevious: (state) => state.currentIndex !== null && state.currentIndex > 0
  },
  actions: {
    toggleSong(song) {
      if (this.currentSong?.id === song.id) {
        this.playbackRequested = !this.playbackRequested
      } else {
        this.queue = [song]
        this.currentIndex = 0
        this.isPlaying = false
        this.playbackRequested = true
      }
    },
    addSong(song) {
      this.queue.push(song)
      if (this.currentIndex === null) {
        this.currentIndex = 0
      }
    },
    nextSong() {
      if (this.currentIndex !== null && this.currentIndex < this.queue.length - 1) {
        this.currentIndex++
      }
    },
    prevSong() {
      if (this.currentIndex !== null && this.currentIndex > 0) {
        this.currentIndex--
      }
    },
    
    setQueue(songs) {
      this.queue = songs
      this.currentIndex = 0
      this.isPlaying = false
      this.playbackRequested = true
    }
  }
})