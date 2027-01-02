<script setup>
import {ref } from 'vue'
import { fetchPosts } from '../client/api'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import config from '../config'


const auth = useAuthStore()
const userProfile = ref({...auth.user})
const router = useRouter()
const isLoading = ref(false)
const posts = ref([])
const error = ref(null)

const loadPosts = async () => {
  isLoading.value = true
  try {
    const data = await fetchPosts(userProfile.value.id)
    posts.value = data.items
  } catch (err) {
    error.value = err
  } finally {
    isLoading.value = false
  }
}
onMounted(() => {
  if (auth.token){
    loadPosts()
  }
})

</script>

<template>
    <section class="profile profile__section-title">
      <div class="profile__header">
        <div v-if="userProfile?.profileImg">
          <img class="profile__avatar" :src="userProfile?.profileImg" alt="Profile Avatar" />
        </div>
        <div v-else class="profile__avatar--empty">No Image</div>
        <div class="profile__name">
          <p>{{ userProfile?.name }} {{ userProfile?.surname }}</p>
          <p>{{ userProfile?.username }}</p>
        </div>
        <div class="profile__bio">{{ userProfile?.bio }}</div>
        <button class="btn" @click="() => { auth.logout(); router.push('/login') }">Logout</button>
      </div>
    </section>
    <section class="feed-post">
      <div v-if="isLoading">Loading...</div>
      <div v-if="error">{{ error.message }}</div>
      <div v-else>
        <div v-for="post in posts" :key="post.id" class="feed-post__item">
          <div class="feed-post__header">
            <div v-if="post.userProfileImg">
              <img class="feed-post__avatar" :src="post?.userProfileImg" alt="User Avatar" />
            </div>
            <div v-else class="feed-post__avatar--empty">No Image</div>
            <div class="feed-post__username">{{ post?.username }}</div>
          </div>
          <div class="feed-post__message">{{ post?.message }}</div>
        </div>
      </div>
    </section>
</template>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
}

.profile__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  margin-bottom: 28px;
}

.profile__avatar,
.profile__avatar--empty {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--line);
}

.profile__avatar--empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
  font-size: 1.25rem;
}

.profile__name {
  font-size: 1.3rem;
  font-weight: 500;
  color: var(--ink);
}

.profile__bio {
  font-size: 0.9rem;
  line-height: 1.4;
  max-width: 280px;
}

.profile__section-title {
  font-size: 1rem;
  font-weight: 500;
  color: var(--ink);
  margin-bottom: 8px;
}

.feed-post {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}

.feed-post__header {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 10px;
  align-items: center;
}

.feed-post__avatar,
.feed-post__avatar--empty {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--line);
}

.feed-post__avatar--empty {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: var(--muted);
}

.feed-post__username {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ink);
}

.feed-post__message {
  font-size: 0.9rem;
  line-height: 1.4;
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