<script setup>
  import { ref, onMounted } from 'vue';
  import { useAuthStore } from '../stores/auth'
  import { songQueueStore } from '../stores/songQueue'
  import config from '../config.js'
  import PlayListModal from './playListModal.vue'
  import SongList from './songList.vue'

  const props = defineProps({
    id: {
        type: String,
        required: true
    }
  })

  const artistSongs = ref([]);
  const song = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const queueStore = songQueueStore()
  const auth = useAuthStore()
  const showPlaylistModal = ref(false)
  const playListMessage = ref('')


  function handleAdded(playlistName) {
    playListMessage.value = `Added to ${playlistName}.`
  }

  function addToPlaylist() {
  playListMessage.value = ''
  showPlaylistModal.value = true
  }
  
  function playSong(song) {
    console.log(`Playing song ${song.id}`);
    queueStore.toggleSong(song);
  }

  async function fetchSong() {
    try{
      isLoading.value = true;
      const response = await fetch(`${config.apiUrl}/songs/${props.id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch song');
      }
      song.value = await response.json();
      error.value = null;    } catch (err) {
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  }
  
  async function fetchArtistSongs() {
    let url = `${config.apiUrl}/songs?artistId=${song.value.artistId}`;
    isLoading.value = true
    try{
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      // Remove the current song from the related songs list
      data.items = data.items.filter(item => item.id !== song.value.id);
      // takes maxArtistSongs config related songs at most
      artistSongs.value = data.items.slice(0, config.maxArtistSongs);
      return data;
    } catch (err) {
        error.value = err.message;
        return null;
    }
    finally {
      isLoading.value = false;
    }
  }

  onMounted(async () => {
    await fetchSong();
    await fetchArtistSongs();
  });
</script>

<template>
  <div class="song-detail">
    <div v-if="!isLoading && song">
      <section>
        <div class="song-detail__layout">
          <div class="song-detail__info">
            <p class="song-detail__title">{{ song.title }}</p>
            <p class="song-detail__artist">{{ song.artistName }}</p>
            <p>Album: {{ song.albumName }}</p>
            <p>Duration: {{ config.formatTime(song.duration) }}</p>
            <p>Genre: {{ song.genre }}</p>
            <p>Release Date: {{ config.formatDate(song.releaseDate) }}</p>
            <p>Popularity: {{ song.popularity }}</p>
          </div>
          <img
            :src="song.albumCover"
            :alt="`Cover of ${song.albumName}`"
            class="song-detail__cover"
          />
        </div>
        <div class="btn-layout">
          <button class="btn add-to-playlist__option" @click="playSong(song)">Play Song</button>
          <button :disabled="!auth.token" class="btn add-to-playlist__option" @click="addToPlaylist">Add to Playlist</button>
        </div>
        <!-- Playlist modal -->
        <PlayListModal 
            v-if="showPlaylistModal" 
            :songId="song.id" 
            @close="showPlaylistModal = false" 
            @added="handleAdded" />
     </section> 
     <section class="song-detail__related">
       <h2 class="song-detail__section-title">Related Songs</h2>
       <SongList 
          :songs="artistSongs"
          :canAddToPlayList="auth.token"
          :canRemoveFromPlayList="false"/>
     </section>
    </div>
    <div v-else-if="isLoading">
      <p>Loading...</p>
    </div>
    <div v-else-if="error">
      <p>{{ error }}</p>
    </div>
    <div v-else>
      <p>Song not found.</p>
    </div>
  </div>
</template>


<style scoped>
.song-detail {
  display: grid;
  gap: 10px;
  align-content: start;
}

.song-detail__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(90px, 40%);
  gap: 16px;
  align-items: start;
  margin-bottom: 20px;
}

.song-detail__info {
  display: grid;
  gap: 6px;
  overflow-wrap: anywhere;
}

.song-detail__cover {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 10px;
  background: var(--line);
  box-shadow: 0 6px 16px rgb(0 0 0 / 15%);
}

.song-detail__title {
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--ink);
}

.song-detail__artist {
  text-align: left;
  color: var(--text);
  font-size: 1rem;
}

.song-detail__artist:hover {
  color: var(--accent);
}

.song-detail__actions {
  margin-top: 8px;
}

.song-detail__related {
  margin-top: 24px;
}

.song-detail__section-title {
  font-size: 1rem;
  font-weight: 500;
  color: var(--ink);
  margin-bottom: 8px;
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

.add-to-playlist {
  display: flex;
  flex-direction: column;
}

.add-to-playlist__option {
  width: 100%;
  text-align: left;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  color: var(--surface);
}

.add-to-playlist__option:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

</style>