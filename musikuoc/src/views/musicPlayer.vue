<script setup>
    import { ref } from 'vue'
    import config from '../config.json'

    defineProps({
    song: Object
    })

    //we have to customize the audio player controls
    //instead of using the default audio controls.
const audio = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const error = ref('')

// play/pause the audio player
async function togglePlayback() {
  if (!audio.value) return

  if (audio.value.paused) {
    try {
      await audio.value.play()
    } catch {
      error.value = 'Unable to play this song.'
    }
  } else {
    audio.value.pause()
  }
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


// format the time in minutes and seconds
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}
</script>

<template>
    <section v-if="song.id" class="player-bar is-visible" aria-label="Music player">
        <audio
            :key="song.id"
            :src="`${config.apiUrl}/play/${encodeURIComponent(song.id)}`"
            ref="audio"
            @loadstart="error = ''; currentTime = 0; duration = 0"
            @loadedmetadata="updateDuration"
            @timeupdate="updateTime"
            @play="isPlaying = true"
            @pause="isPlaying = false"
            @ended="isPlaying = false"
            @error="error = 'Unable to load this song.'"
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

            <img
                v-if="song.cover"
                class="player-bar__cover"
                :src="song.cover"
                alt=""
            >
            <div v-else class="player-bar__cover" aria-hidden="true" />

            <div class="player-bar__info">
                <strong class="player-bar__title">{{ song.title }}</strong>
                <span class="player-bar__artist">{{ song.artist || 'Unknown artist' }}</span>
            </div>

            <button type="button" aria-label="Previous song" disabled>
                <i class="fa-solid fa-backward-step" aria-hidden="true" />
            </button>

            <button
                type="button"
                class="player-bar__play"
                :aria-label="isPlaying ? 'Pause' : 'Play'"
                @click="togglePlayback"
            >
                <i :class="isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true" />
            </button>

            <button type="button" aria-label="Next song" disabled>
                <i class="fa-solid fa-forward-step" aria-hidden="true" />
            </button>

            <span class="player-bar__time">{{ formatTime(currentTime) }}</span>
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

</style>

