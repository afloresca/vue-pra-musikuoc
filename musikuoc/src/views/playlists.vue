<script setup>
    import { onMounted, ref } from 'vue'
    import { RouterLink } from 'vue-router'
    import { useAuthStore } from '../stores/auth'
    import config from '../config.js'

    const auth = useAuthStore()

    const playlists = ref([])
    const isLoading = ref(false)
    const isSaving = ref(false)
    const error = ref(null)
    const playlistDialog = ref(null)
    const playlistName = ref('')
    const playlistDescription = ref('')

    const createPlaylist = async () => {
        isSaving.value = true
        error.value = null
        try {
            const response = await fetch(`${config.apiUrl}/playlists`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${auth.token}`
                },
                body: JSON.stringify({
                    name: playlistName.value,
                    description: playlistDescription.value
                })
            })

            if (!response.ok) {
                throw new Error(`Could not create playlist (${response.status})`)
            }

            playlistName.value = ''
            playlistDescription.value = ''
            playlistDialog.value?.close()
            fetchPlaylists()
        } catch (err) {
            error.value = err.message
        } finally {
            isSaving.value = false
        }
    }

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

  <dialog ref="playlistDialog" aria-labelledby="playlistModalLabel">
    <div class="create-playlist">
      <div id="playlistModalLabel" class="create-playlist__header"> 
          <h2>Create Playlist</h2>
          <button @click="playlistDialog.close()">X</button>
      </div>

      <form class="create-playlist__form" @submit.prevent="createPlaylist">
        <input type="text" placeholder="Playlist Name" v-model="playlistName" />
        <input type="text" placeholder="Description" v-model="playlistDescription" />
        <button class="btn" type="submit" :disabled="isSaving || !playlistName">{{ isSaving ? 'Creating...' : 'Create' }}</button>
        <p v-if="error" class="create-playlist__error">{{ error }}</p>
      </form>
    </div>
  </dialog>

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

    .create-playlist__header {
      display: grid;
      grid-template-columns: 1fr auto;
      justify-content: space-between;
      align-items: center;
    }

    dialog[open] {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 430px;
      border: 0;
      border-radius: 10px;
      padding: 24px;
      position: fixed;
      top: auto;
      bottom: 0;
      left: 0;
      right: 0;
      margin: 0 auto;
    }

    dialog::backdrop {
      background: rgb(0 0 0 / 60%);
    }

    .create-playlist__form {
      display: grid;
      place-items: center;
      gap: 16px;
      width: 100%;
      max-width: 430px;
    }
    .create-playlist__error {
      color: red;
      font-size: 0.85rem;
      text-align: center;
    }
</style>