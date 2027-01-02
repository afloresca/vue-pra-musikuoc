
import config from '../config'
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()

const createUserPlaylist = async (playlistName, description) => {
    const response = await fetch(`${config.apiUrl}/playlists`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`
        },
        body: JSON.stringify({
            name: playlistName,
            description: description
        })
    })
    if (!response.ok) {
        throw new Error(`Could not create playlist (${response.status})`)
    }
    return response.json()
}

const addSongToPlaylist = async (playlistId, songId) => {
    const response = await fetch(`${config.apiUrl}/playlists/${playlistId}/songs`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`
        },
        body: JSON.stringify({ songId })
    })
    if (!response.ok) {
        throw new Error(`Could not add song to playlist (${response.status})`)
    }
    return response.json()
}


const fetchUserPlaylists = async () => {
    const response = await fetch(`${config.apiUrl}/playlists`, {
        headers: { Authorization: `Bearer ${auth.token}` }
    })

    if (!response.ok) {
        throw new Error(`Could not load playlists (${response.status})`)
    }
    return response.json()
}

const fetchPlaylist = async (playlistId) => {
    const response = await fetch(`${config.apiUrl}/playlists/${playlistId}`, {
        headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (!response.ok) {
        throw new Error(`Could not load playlist (${response.status})`)
    }
    return response.json()
}

const removePlaylist = async (playlistId) => {
    const response = await fetch(`${config.apiUrl}/playlists/${playlistId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (!response.ok) {
        throw new Error(`Could not delete playlist (${response.status})`)
    }
    return response.json()
}

const fetchSong = async (songId) => {
    const response = await fetch(`${config.apiUrl}/songs/${songId}`, {
        headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (!response.ok) {
        throw new Error(`Could not load song (${response.status})`)
    }
    return response.json()
}

const fetchSongsByArtist = async (artistId) => {
    const response = await fetch(`${config.apiUrl}/songs?artistId=${artistId}`, {
        headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (!response.ok) {
        throw new Error(`Could not load songs by artist (${response.status})`)
    }
    return response.json()
}


const removeSongFromPlaylist = async (playlistId, songId) => {
    const response = await fetch(`${config.apiUrl}/playlists/${playlistId}/songs/${songId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${auth.token}` }
    })
    if (!response.ok) {
        throw new Error(`Could not delete song from playlist (${response.status})`)
    }
    return response.json()
}


const fetchPosts = async (userId) => {
    const response = await fetch(`${config.apiUrl}/feed/user/${userId}?limit=10&offset=0`)
    if (!response.ok) {
      throw new Error('Failed to fetch posts')
    }
    return response.json()
}

const fetchSongs = async(genre, limit, offset) => {
  let url = `${config.apiUrl}/songs?limit=${limit.value}&offset=${offset.value}`;
  if (genre !== 'All') {
    url += `&genre=${genre}`;
  }
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch songs')
  }
  return response.json()
}

const userLogin = async (username, password) => {
  const response = await fetch(`${config.apiUrl}/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  })
  if (!response.ok) {
    throw new Error('Failed to login')
  }
  return response.json()
}

export { 
        fetchPosts, 
        fetchSongs, 
        userLogin, 
        removeSongFromPlaylist, 
        removePlaylist, 
        fetchPlaylist,
        fetchUserPlaylists,
        addSongToPlaylist,
        createUserPlaylist,
        fetchSong,
        fetchSongsByArtist
    }