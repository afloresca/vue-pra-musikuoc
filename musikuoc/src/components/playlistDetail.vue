<script setup>
//https://vuejs.org/guide/components/props.html
    defineProps({
    id: {
        type: String,
        required: true
    }
    })
</script>

<template>
  <div class="playlist-detail">
    <h2>Playlist ID: {{ id }}</h2>
  </div>
</template>


<style scoped>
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