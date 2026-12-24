<script setup>

</script>

<template>
  <div class="home">
    <h1>Welcome to the Home Page</h1>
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