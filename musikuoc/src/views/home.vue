<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import config from '../config.js'
import { songQueueStore } from '../stores/songQueue'

const genres = ref(['All', 'Rock', 'Pop', 'Jazz', 'Electronic', 'Hip-Hop'])
const activeGenre = ref('All')
const offset = ref(0)
const limit = ref(10)
const songs = ref([])
const paginator = ref([])
const isLoading = ref(false)
const error = ref(null)

const queueStore = songQueueStore()

const loadedCount = computed(() => songs.value.length)
/**
 * song fetching function
 */
async function fetchSongs() {
  let url = `${config.apiUrl}/songs?limit=${limit.value}&offset=${offset.value}`;
  if (activeGenre.value !== 'All') {
    url += `&genre=${activeGenre.value}`;
  }
  isLoading.value = true
  try{
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    songs.value = data.items;
    paginator.value = data.paginator;
    console.log(data.items);
    return data;
  } catch (err) {
      error.value = err.message;
      return null;
  }
  finally {
    isLoading.value = false;
  }
}

function applyFilter(genre) {
  activeGenre.value = genre
  offset.value = 0
  fetchSongs()
}

onMounted(() => {
  fetchSongs()
})

</script>

<template>
  <div class="home">
    <h1>Discover</h1>
    <div class="genre-filter">
      <div
        v-for="genre in genres"
        :key="genre"
        :class="['genre-filter__item', { 'is-active': activeGenre === genre }]"
        @click="applyFilter(genre)"
      >
        {{ genre }}
      </div>
    </div>
    <div v-if="isLoading">Loading...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="!isLoading && !error">
      <!-- songs begin here -->
      <div class="song-list">
        <div v-for="song in songs" :key="song.id" class="song-card">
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
        </div>
      </div>
      <!-- The Load more button hides when all songs are loaded -->
      <button 
        v-if="offset + loadedCount < paginator.total"
        class="btn stack-center"
        @click="offset = (offset + limit); fetchSongs()">Load More
      </button>
    </div>
  </div>
</template>

<style scoped>
    .home {
    display: flex;
    flex-direction: column;
    gap: 8px;
    }

    .genre-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 16px;
    margin-bottom: 12px;
    }

    .genre-filter__item {
    font-size: 0.85rem;
    color: var(--muted);
    padding-bottom: 2px;
    border-bottom: 1px solid transparent;
    }

    .genre-filter__item.is-active {
    color: var(--accent);
    border-bottom-color: var(--accent);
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
    color: var(--ink);
    }

    .add-to-playlist__option:disabled {
    opacity: 0.5;
    }
</style>