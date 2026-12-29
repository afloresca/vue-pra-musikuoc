<script setup>
    import { onMounted, ref } from 'vue'
    import { RouterLink } from 'vue-router'
    import { useAuthStore } from '../stores/auth'
    import config from '../config.js'

    const auth = useAuthStore()

    const playlists = ref([])
    const isLoading = ref(false)
    const error = ref(null)
    const showPlayListModal = ref(false)
    const playlistDialog = ref(null)

        //fetch playlists from the API
    const fetchPlaylists = async () => {
        isLoading.value = true
        error.value = null
        try {
            const response = await fetch(`${config.apiUrl}/playlists`, {
                headers: { Authorization: `Bearer ${auth.token}` }
            })

            if (!response.ok) {
                throw new Error(`Could not load playlists (${response.status})`)
            }

            playlists.value = await response.json()
        } catch (err) {
            error.value = err.message
        } finally {
            isLoading.value = false
        }
    }


    const openPlayListModal = () => {
      playlistDialog.value?.showModal()
    }

    onMounted(fetchPlaylists)
</script>

<template>
  <div class="playlists">
    <div class="playlists-toolbar">
        <h1 class="playlists-toolbar__title">Playlists</h1>
        <div v-if="!error && !isLoading">
            <button class="btn create-playlist" @click="openPlayListModal">
            Create Playlist
          </button>
        </div>
    </div>
    
    <div v-if="isLoading">Loading...</div>
    <div v-if="error">{{ error }}</div>

    <div v-if="playlists.length === 0 && !isLoading">No playlists found.</div>
    <RouterLink v-for="playlist in playlists" :key="playlist.id" 
      :to="{ name: 'playlistDetail', params: { id: playlist.id } }"
      class="playlist-card">
      <div class="playlist-card__cover" v-if="playlist.coverUrl">
        <img class="playlist-card__cover" :src="playlist.coverUrl" alt="Cover" />
      </div>
      <div v-else class="playlist-card__cover--empty">
        No Cover
      </div>
      <div class="playlist-card__meta">
        <div class="playlist-card__title">{{ playlist.name }}</div>
        <p>{{ playlist.description }}</p>
      </div>
      <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
    </RouterLink>
  </div>

  <!-- Playlist creation modal -->
  <div class="create-playlist">
    <dialog ref="playlistDialog">Modal</dialog>
  </div>
</template>

<style scoped>
    .playlists-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
    }

    .playlists-toolbar__title {
    margin: 0;
    }

    .playlist-card {
    display: grid;
    grid-template-columns: 48px 1fr auto;
    gap: 12px;
    align-items: center;
    width: 100%;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
    text-align: left;
    }

    .playlist-card__cover,
    .playlist-card__cover--empty {
    width: 48px;
    height: 48px;
    border-radius: 2px;
    object-fit: cover;
    background: var(--line);
    }

    .playlist-card__cover--empty {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
    }

    .playlist-card__meta {
    min-width: 0;
    display: flex;
    flex-direction: column;
    }

    .playlist-card__title {
    font-size: 0.95rem;
    color: var(--ink);
    font-weight: 500;
    }

    .playlist-card__chevron {
    font-size: 0.75rem;
    }

    .create-playlist {
    display: grid;
    gap: 14px;
    }
</style>