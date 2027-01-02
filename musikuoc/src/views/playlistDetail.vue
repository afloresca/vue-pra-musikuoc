<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { songQueueStore } from '../stores/songQueue'
import config from '../config.js'
import SongList from './songList.vue'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const queueStore = songQueueStore()
const router = useRouter()

const isLoading = ref(false)
const error = ref(null)

const props = defineProps({
    id: {
        type: String,
        required: true
    }
    })

    const deleteSongFromPlaylist = async (songId) => {
        try {
            const response = await fetch(`${config.apiUrl}/playlists/${props.id}/songs/${songId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${auth.token}` }
            })
            if (!response.ok) {
                throw new Error(`Could not delete song from playlist (${response.status})`)
            }
            // Refresh the playlist after deletion
            await fetchPlaylist()
        } catch (err) {
            error.value = err.message
        }
    }

    const playPlaylist = () => {
        if (playlist.value.songs && playlist.value.songs.length > 0) {
            queueStore.setQueue(playlist.value.songs)
        }
    }

    const deletePlaylist = async () => {
        try {
            const response = await fetch(`${config.apiUrl}/playlists/${props.id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${auth.token}` }
            })
            if (!response.ok) {
                throw new Error(`Could not delete playlist (${response.status})`)
            }
            //redirection to the previous page 
            router.back()
        } catch (err) {
            error.value = err.message
        }
    }
    const playlist = ref({})

    const fetchPlaylist = async () => {
        isLoading.value = true
        error.value = null
        try {
            const response = await fetch(`${config.apiUrl}/playlists/${props.id}`, {
                headers: { Authorization: `Bearer ${auth.token}` }
            })

            if (!response.ok) {
                throw new Error(`Could not load playlists (${response.status})`)
            }

            playlist.value = await response.json()
        } catch (err) {
            error.value = err.message
        } finally {
            isLoading.value = false
        }
    }

    onMounted(fetchPlaylist)
</script>

<template>
  <div>
    <h2 class="playlist-header">Playlist</h2>
    <p v-if="isLoading">Loading...</p>
    <p v-else-if="error">{{ error }}</p>
    <div v-else>
      <section>
        <div class="playlist-detail">
          <div v-if="playlist.coverUrl">
            <img class="playlist-header__cover" :src="playlist.coverUrl" alt="Cover" />
          </div>
          <div v-else class="playlist-header__cover--empty">
            No Cover
          </div>
          <div>
            <h2 class="playlist-header__name"> {{ playlist.name }}</h2>
            <p>{{ playlist.description }}</p>
          </div>
        </div>
        <div class="playlist-header__actions playlist-detail" >
          <button class="btn" @click="playPlaylist">Play</button>
          <button class="btn" @click="deletePlaylist">Delete</button>
        </div>
      </section>
      <section class="song-list">
        <h2 class="song-list__header">Playlist Songs</h2>
        <SongList 
            :songs="playlist.songs"
            :canAddToPlayList="false"
            :canRemoveFromPlayList="!!auth.token"
            @removeFromPlayList="deleteSongFromPlaylist"
            />
     </section>
    </div>

  </div>

</template>


<style scoped>
  .playlist-detail {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(90px, 40%);
    gap: 16px;
    align-items: start;
    margin-bottom: 20px;
  }
  .playlist-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    text-align: center;
  }

  .playlist-header__cover,
  .playlist-header__cover--empty {
    width: 140px;
    height: 140px;
    object-fit: cover;
    border-radius: 2px;
    background: var(--line);
    margin-bottom: 8px;
  }

  .playlist-header__cover--empty {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
    font-size: 1.5rem;
  }

  .playlist-header__name {
    font-size: 1.4rem;
    font-weight: 500;
    color: var(--ink);
  }

  .playlist-header__actions {
    margin-top: 8px;
  }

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

</style>