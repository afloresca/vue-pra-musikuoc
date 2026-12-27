<script setup>
  import { RouterView, RouterLink } from 'vue-router'
  import MusicPlayer from './views/musicPlayer.vue'
  import { useAuthStore } from './stores/auth'

  const authStore = useAuthStore()
</script>

<template>
  <header class="site-header">
    <h1 class="site-header__title">MUSIKUOC</h1>
  </header>
  <main class="app-main">
    <RouterView /> 
  </main>
  

  <MusicPlayer />



  <nav class="nav-bar">
    <!-- exact-active-class will activate when the route matches exactly -->
    <RouterLink to="/" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-house"></i></RouterLink>
    <RouterLink to="/feed" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-rss"></i></RouterLink>
    <RouterLink to="/playlists" class="nav-bar__link" exact-active-class="is-active"><i class="fa-solid fa-list"></i></RouterLink>
    <RouterLink to="/profile" class="nav-bar__link" exact-active-class="is-active">
      <img v-if="authStore.user.profileImg" :src="authStore.user.profileImg" alt="Profile" class="nav-bar__avatar" />
      <i v-else class="fa-solid fa-user-plus"></i>
    </RouterLink>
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


.btn--circle.is-disabled {
  opacity: 0.35;
  cursor: not-allowed;
  pointer-events: none;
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