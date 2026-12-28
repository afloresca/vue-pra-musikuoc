<!-- Modal component for playlist addition -->
<script setup>
    import { onMounted, ref } from 'vue'
    import { useAuthStore } from '../stores/auth'
    import config from '../config.js'
    const props = defineProps({
        songId: {
            type: String,
            required: true
        }
    })
    const auth = useAuthStore()
    const emit = defineEmits(['close', 'added']) // Define the events that this component can emit

    const dialog = ref(null)
    const playlists = ref([])
    const isLoading = ref(false)
    const isSaving = ref(false)
    const error = ref(null)

    //if eventually you want to cancel
    const cancel = (event) => {
        if (isSaving.value){
            event.preventDefault()
        }
        emit('close')   
    }

    //function to add a song to a playlist
    const addToPlaylist = async (playlist) => {
        isSaving.value = true
        error.value = null
        try {
            const response = await fetch(`${config.apiUrl}/playlists/${playlist.id}/songs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${auth.token}`
                },
                body: JSON.stringify({ songId: props.songId })
            })

            if (!response.ok) {
                throw new Error(`Could not add song to playlist (${response.status})`)
            }
            console.log(response.status, await response.json())
            emit('added', playlist.id)
        } catch (err) {
            error.value = err.message
        } finally {
            isSaving.value = false
            dialog.value.close()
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

    onMounted(async () => {
        dialog.value.showModal()
        await fetchPlaylists()
    })


</script>

<template>
    <!--The browser’s <dialog> handles modal focus and Escape. The component receives songId as a prop, and sends close and added events back to its parent.-->
    <!-- let's identify this dialog as playlist-title-->
    <dialog ref="dialog" aria-labelledby="playlist-title" @close="emit('close')" @cancel="cancel">
        <div class="header">
            <h2 id="playlist-title">Add to playlist</h2>
            <button type="button" @click="dialog.close()">X</button>
        </div>

        <p v-if="isLoading">Loading playlists...</p>
        <p v-else-if="!playlists.length && !error">You have no playlists yet.</p>

        <ul v-if="playlists.length">
        <!-- Let's show all the playlists -->
        <li v-for="playlist in playlists" :key="playlist.id">
            <button type="button" :disabled="isSaving" @click="addToPlaylist(playlist)">
            {{ playlist.name }}
            </button>
        </li>
        </ul>

        <p v-if="error" role="alert">{{ error }}</p>
    </dialog>
</template>

<style scoped>
/* Styles for the playlist modal dialog, didn't found any specific design in the project */
dialog {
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

.header {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
    align-items: center;
}
</style>