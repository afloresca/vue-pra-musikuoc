<script setup>
</script>

<template>
  <div class="playlists">
    <h1>Playlists</h1>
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