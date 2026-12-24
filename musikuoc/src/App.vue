<script setup>
  import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <h1 class="site-header__title">MUSIKUOC</h1>
  </header>
  <main class="app-main">
    <RouterView /> 
  </main>
  <nav class="nav-bar">
    <!-- exact-active-class will activate when the route matches exactly -->
    <RouterLink to="/" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-house"></i></RouterLink>
    <RouterLink to="/feed" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-rss"></i></RouterLink>
    <RouterLink to="/playlists" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-list"></i></RouterLink>
    <RouterLink to="/profile" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-user"></i></RouterLink>
  </nav>
</template>

<style scoped>
.app-main {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  padding-bottom: 1.5rem;
}

.site-header {
  padding: 14px 16px;
  text-align: center;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
  z-index: 2;
}
.site-footer {
  padding: 14px 16px;
  text-align: center;
  border-top: 1px solid var(--line);
  background: var(--surface);
  z-index: 2;
}

.site-header__title {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
}

.nav-bar {
  display: flex;
  justify-content: space-around;
  padding: 12px 8px;
  border-top: 1px solid var(--line);
  background: var(--surface);
  border-end-end-radius: 20px;
  border-end-start-radius: 20px;
  z-index: 3;
}

.nav-bar__link {
  text-decoration: none;
  background: none;
  border: none;
  font-size: 1.15rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  color: var(--muted);
}

.nav-bar__avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
}

.nav-bar__link.is-active {
  color: var(--accent);
}

.player-bar {
  background: var(--surface);
  border-top: 1px solid var(--line);
  z-index: 2;
  min-height: 0;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.2s ease;
}

.player-bar.is-visible {
  max-height: 90px;
}

.player-bar__progress {
  padding: 0 12px;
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
  grid-template-columns: 40px 1fr auto auto;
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

.btn--circle.is-disabled {
  opacity: 0.35;
  cursor: not-allowed;
  pointer-events: none;
}

.player-bar__time {
  min-width: 32px;
  text-align: right;
}

.create-feed-post {
  display: grid;
  gap: 14px;
}

.create-feed-post__song {
  display: grid;
  gap: 2px;
  margin: 0;
}

.create-feed-post__song-title {
  font-weight: 500;
  color: var(--ink);
}

</style>