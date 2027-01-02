<script setup>
  /**
   * Song List Component, this handles displaying a list of songs with pagination and filtering by genre and artist.
   */
  import { ref } from 'vue'
  import PlayListModal from './playListModal.vue'
  import { RouterLink } from 'vue-router'
  import config from '../config.js'
  import { songQueueStore } from '../stores/songQueue.js'

  const props = defineProps({
    songs: {
      type: Array,
      required: true
    },
    canAddToPlayList: {
      type: Boolean,
      default: false
    },
    canRemoveFromPlayList: {
      type: Boolean,
      default: false
    }
  })
  const emit = defineEmits(['addToPlayList', 'removeFromPlayList']) 
  const songs = ref(props.songs || [])
  const queueStore = songQueueStore()
  const showPlaylistModal = ref(false)
  const currentSongId = ref(null)

  function addToPlaylist(songId) {
    currentSongId.value = songId
    showPlaylistModal.value = true
  }

  function handleAdded() {
    emit('addToPlayList', currentSongId.value)
  }
  
  function handleRemoved(songId) {
    currentSongId.value = songId
    emit('removeFromPlayList', currentSongId.value)
  }
</script>

<template>
  <!-- songs begin here -->
  <div class="song-list">
     <!-- Depending on whether the user can add to playlist, the song card will have an extra column -->
    <div v-for="song in songs" :key="song.id" 
          class="song-card"  
          :class="{ 'song-card--with-add': canAddToPlayList || canRemoveFromPlayList }">
      <button
        type="button"
        class="player-bar__play"
        :aria-label="queueStore.isPlaying && queueStore.currentSong?.id === song.id ? 'Pause' : 'Play'"
        @click="queueStore.toggleSong(song)"
      >
        <i :class="queueStore.isPlaying && queueStore.currentSong?.id === song.id ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true" />
      </button>
      <div class="song-card__main">
        <RouterLink :to="`/song/${song.id}`" class="song-card__cover-link">
          <img :src="song.albumCover" alt="" class="song-card__cover" />
        </RouterLink>
        <div class="song-card__meta">
          <RouterLink :to="`/song/${song.id}`" class="song-card__title">{{ song.title }}</RouterLink>
          <RouterLink :to="`/artists/${song.artistId}`" class="song-card__artist">{{ song.artistName}}</RouterLink>
        </div>
      </div>
      <div class="song-card__trailing">
        <div class="song-card__duration">{{ config.formatTime(song.duration) }}</div>
      </div>
      <div class="song-card__trailing">
        <button v-if="canAddToPlayList" type="button" class="add-to-playlist" @click="addToPlaylist(song.id)">+</button>
        <button v-if="canRemoveFromPlayList" type="button" class="add-to-playlist" @click="handleRemoved(song.id)">X</button>
      </div>

    </div>
  </div>
      <!-- Playlist modal -->
  <PlayListModal 
      v-if="showPlaylistModal" 
      :songId="currentSongId" 
      @close="showPlaylistModal = false" 
      @added="handleAdded"
      @removed="handleRemoved" />
</template>

<style scoped>
    .song-list {
    display: flex;
    flex-direction: column;
    }

    .song-card {
    display: grid;
    grid-template-columns: 28px 1fr auto;
    gap: 10px;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--line);
    }

    .song-card--with-add {
      grid-template-columns: 28px 1fr auto auto;
    }

    .song-card--borderless {
    border-bottom: none;
    padding: 0;
    }

    .song-card__main {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 10px;
    align-items: center;
    min-width: 0;
    }

    .song-card__cover-link {
    display: block;
    text-decoration: none;
    }

    .song-card__cover {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 2px;
    background: var(--line);
    }

    .song-card__meta {
    min-width: 0;
    }

    .song-card__title {
    display: block;
    font-size: 0.9rem;
    color: var(--ink);
    font-weight: 500;
    text-decoration: none;
    }

    .song-card__title:hover {
    color: var(--accent);
    }

    .song-card__artist {
    display: block;
    color: var(--muted);
    text-decoration: none;
    }

    .song-card__artist:hover {
    color: var(--accent);
    }

    .song-card .btn--circle-play {
    color: var(--accent);
    font-size: 0.85rem;
    }

    .song-card__trailing {
    display: flex;
    align-items: center;
    gap: 4px;
    }

    .song-card__duration {
    min-width: 36px;
    text-align: right;
    }

    .add-to-playlist {
    display: flex;
    flex-direction: column;
    }

    .add-to-playlist__option {
    width: 100%;
    text-align: left;
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
    color: var(--ink);
    }

    .add-to-playlist__option:disabled {
    opacity: 0.5;
    }
</style>