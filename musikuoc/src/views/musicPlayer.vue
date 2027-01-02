<script setup>

import { ref, computed, watch } from 'vue'
import { songQueueStore } from '../stores/songQueue'
import config from '../config.js'

//it checks queue and current song index to get the current song
const queueStore = songQueueStore()

const song = computed(() => queueStore.currentSong)



//we have to customize the audio player controls
//instead of using the default audio controls.
const audio = ref(null)
const currentTime = ref(0)
const duration = ref(0)
const error = ref('')
const hasPrevious = computed(() => queueStore.hasPrevious)
const hasNext = computed(() => queueStore.hasNext)

// play/pause the audio player
function togglePlayback() {
  queueStore.playbackRequested = !queueStore.playbackRequested
}

function previousSong() {
  if (hasPrevious.value) {
    queueStore.prevSong()
  }
}

function nextSong() {
  if (hasNext.value) {
    queueStore.nextSong()
  }
}

/* a watcher to handle playback changes and song changes
 it watches for changes in the song ID, playback requests, and audio element
 if there is no song or audio player, it returns without doing anything
 if playback is not requested, it pauses the player and returns
 otherwise, it tries to play the song and handles any errors that occur
*/
watch(
  [() => song.value?.id, () => queueStore.playbackRequested, audio],
  async ([songId, playbackRequested, player], _previous, onCleanup) => {
    if (!player || !songId) return

    if (!playbackRequested) {
      player.pause()
      return
    }

    error.value = ''
    let cancelled = false
    onCleanup(() => { cancelled = true })
    try {
      await player.play()
    } catch {
      if (!cancelled && audio.value === player && queueStore.playbackRequested && song.value?.id === songId) {
        error.value = 'Unable to play this song.'
        queueStore.playbackRequested = false
        queueStore.isPlaying = false
      }
    }
  },
  { flush: 'post', immediate: true }
)

function syncPlayback(event) {
  if (event.currentTarget === audio.value) {
    queueStore.isPlaying = !event.currentTarget.paused
  }
}

function stopPlayback() {
  queueStore.isPlaying = false
  queueStore.playbackRequested = false
}

// update the current time of the audio player
function updateTime() {
  currentTime.value = audio.value.currentTime
}

// update the duration of the audio player
function updateDuration() {
    //we need to check that we have a valid duration.
  duration.value = Number.isFinite(audio.value.duration)
    ? audio.value.duration
    : 0
}

// update the playing state of the audio player
function seek(event) {
  audio.value.currentTime = Number(event.target.value)
}

</script>

<template>
    <section v-if="song" class="player-bar is-visible" aria-label="Music player">
        <audio
            :key="song.id"
            :src="`${config.apiUrl}/play/${encodeURIComponent(song.id)}`"
            ref="audio"
            @loadstart="currentTime = 0; duration = 0"
            @loadedmetadata="updateDuration"
            @timeupdate="updateTime"
            @play="syncPlayback"
            @pause="syncPlayback"
            @ended="stopPlayback"
            @error="stopPlayback(); error = 'Unable to load this song.'"
        >
            Your browser does not support audio playback.
        </audio>

<!-- Here we have our brand new player -->
        <input 
            class="player-bar__progress"
            type="range"
            aria-label="Song position"
            min="0"
            :max="duration"
            step="0.1"
            :value="currentTime"
            :disabled="!duration"
            @input="seek"
        >
        <div class="player-bar__content">
            <img v-if="song.albumCover" class="player-bar__cover" :src="song.albumCover"  alt="Album Cover">
            <div v-else class="player-bar__cover" aria-hidden="true" />

            <div class="player-bar__info">
                <strong class="player-bar__title">{{ song.title }}</strong>
                <span class="player-bar__artist">{{ song.artistName || 'Unknown artist' }}</span>
            </div>

            <button type="button"  aria-label="Previous song" :disabled="!hasPrevious" @click="previousSong">
                <i class="fa-solid fa-backward-step" aria-hidden="true" />
            </button>

            <button type="button" class="player-bar__play"  :aria-label="queueStore.isPlaying ? 'Pause' : 'Play'"
                @click="togglePlayback">
                <i :class="queueStore.isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next song" :disabled="!hasNext" @click="nextSong">
                <i class="fa-solid fa-forward-step" aria-hidden="true" />
            </button>

            <span class="player-bar__time">{{ config.formatTime(currentTime) }}</span>
        </div>

        <p v-if="error" role="alert">{{ error }}</p>
    </section>
</template>

<style scoped>
    .player-bar {
      /* Some original styles have been updated because some parts of the controls were partly hidden
        background: var(--surface);
        border-top: 1px solid var(--line);
        z-index: 2;
        min-height: 0;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.2s ease;*/
        flex: 0 0 auto;
        background: var(--surface);
        border-top: 1px solid var(--line);
        overflow: hidden;
        transition: max-height 0.2s ease;
    }

    .player-bar.is-visible {
     /* some changes here because we cannot rely on max-height
        max-height: 90px; */
        flex: 0 0 auto;
        background: var(--surface);
        border-top: 1px solid var(--line);
    }

    .player-bar__progress {
/*     we need to adjust the padding and color for the progress bar 
         padding: 0 12px;
        cursor: pointer;*/
        display: block;
        width: 100%;
        margin: 0;
        accent-color: var(--accent);
        cursor: pointer;
    }

    .player-bar__progress-track {
        height: 2px;
        background: var(--line);
        position: relative;
    }

    .player-bar__progress-fill {
        height: 100%;
        background: var(--accent);
        position: absolute;
        left: 0;
        top: 0;
    }

    .player-bar__content {
        display: grid;
      /* grid-template-columns: 40px 1fr auto auto; */
        grid-template-columns: 40px minmax(0, 1fr) repeat(3, 32px) auto;
        
        gap: 10px;
        align-items: center;
        padding: 8px 12px 10px;
    }

    .player-bar__content--with-share {
         grid-template-columns: 40px 1fr auto auto auto;
    }

    .player-bar__cover {
        width: 40px;
        height: 40px;
        object-fit: cover;
        border-radius: 2px;
        background: var(--line);
    }

    .player-bar__info {
       min-width: 0;
    }

    .player-bar__title {
        display: block;
        font-size: 0.85rem;
        color: var(--ink);
        font-weight: 500;
        text-decoration: none;
    }

    .player-bar__title:hover {
         color: var(--accent);
    }

    .player-bar__artist {
    display: block;
    text-decoration: none;
    }

    .player-bar__artist:hover {
        color: var(--accent);
    }

    .player-bar__controls {
        display: flex;
        align-items: center;
        gap: 2px;
    }

    .player-bar .btn--circle-play {
        color: var(--accent);
        font-size: 1rem;
    }

    .player-bar__time {
        min-width: 32px;
        text-align: right;
    }

    .player-bar button:disabled {
        color: var(--muted);
        opacity: 0.5;
        cursor: not-allowed;
    }

</style>

