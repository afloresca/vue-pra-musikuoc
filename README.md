# MusikuOC <img align="left" src="docs/images/logo.svg" alt="MusikUOC logo" width="50">

MusikuOC is a Vue 3 web application for a cloud music playback service. Users can browse songs, log in, manage playlists, and share favorite songs through a feed.

## Introduction

The objective of this project is to apply the concepts covered in the Advanced Web Programming course in an application of similar complexity.

The application includes restricted sections that require authentication through the provided API. The project may use the Vue Options API or Composition API, but the selected approach should be used consistently throughout the application.

> [!NOTE]
> This is the project specification for the PRA. Implementation details may vary as long as the overall structure is similar to the provided design.

## Application Overview

The application interface is shown below:

<div align="center">

| | | |
| :---: | :---: | :---: |
| ![Application interface 1](docs/images/image1.png) | ![Application interface 2](docs/images/image2.png) | ![Application interface 3](docs/images/image3.png) |

</div>

### Main Features

- Bottom navigation for Home, Feed, Playlists, and Profile.
- Login form and protected routes.
- Home view with recent songs and genre filtering.
- Optional Feed view for songs shared by users.
- User playlists, including playlist creation and management.
- Profile view with user information and posts.
- A persistent application header and music player.

### Provided Materials

- A backend project that exposes the login, CRUD, and music APIs.
- An initial Vite and Vue project with preconfigured styles and components.
- Shared classes and color variables in `src/styles/main.css`.
- Font Awesome, preinstalled for application icons.

The interface structure may be customized, but it should remain visually similar to the specification.

## Prerequisites

- Node.js
- npm
- The provided local API

## API Installation

The API manages application data and persistence while it is running. It is accessible through a local URL and port and exposes the endpoints documented in Postman:

<https://documenter.getpostman.com/view/16221291/2sBYB1M8Ef>

To start the API:

```bash
cd api
node index.js
```

The API should display a message similar to:

```text
Server started. Port 3000
```

Example API error:

```text
Unauthorized. Please provide a valid token
```

> [!IMPORTANT]
> The API does not use a persistent database. Restarting the API resets all data to its initial state.

Restricted endpoints require the login token in the request header.

## Vue Application Setup

```bash
cd musikuoc
npm install
npm run dev
```

## Navigation

The application uses Vue Router:

| Route | View | Access |
| --- | --- | --- |
| `/` | Home with the initial song list | Public |
| `/song/{id}` | Detailed song page | Public |
| `/playlists` | Current user's playlist list | Protected |
| `/playlist/{id}` | Playlist details | Protected |
| `/login` | Login form | Public |
| `/profile` | User information and posts | Protected |
| `/feed` | Shared posts | Optional |

When a user tries to access a restricted route without authentication, the router must redirect to `/login`. The application should remember the original URL and return the user to it after successful login.

## Common Interface Elements

The header and navigation menu remain fixed while the application content scrolls.

### Header

The header is displayed throughout the application.

![Header](docs/images/image4.png)

### Navigation Menu

The main navigation menu is permanently located at the bottom of the screen:

![Bottom navigation menu](docs/images/image5.png)

It provides access to Home, Feed, Playlists, and Profile. The icon for the active view must use a different color.

When the user is logged in, the Profile button in the navigation menu should be replaced by a link containing the user's image.

### Music Player

The music player is hidden by default and activates when a song or playlist is played.

![Music player](docs/images/image6.png)

- Displays the current cover art, title, and artist.
- Links the title and artist to the song details page.
- Toggles between Play and Pause icons.
- Moves to the previous or next song.
- Disables previous and next controls when no corresponding song exists.
- Provides a progress bar that updates during playback.
- Jumps to the selected position when a progress-bar section is clicked.
- Displays elapsed time in `mm:ss` format.
- Optionally displays a share button for authenticated users.
- Clicking the share button opens the post creation modal.

## Login

The login page is a full-page view that can be opened from the Profile button or through a redirect from a protected route.

Use the login credentials documented in the Postman API. A successful login returns, among other values, a token required by subsequent API requests.

Save the token for the duration of the session. Pinia should be used to manage login and authentication state.

After login, the application must:

1. Remember the route accessed before the redirect.
2. Redirect the user to that route after authentication.
3. Replace the Profile button with a link to the user's profile image.

![Navigation menu for an authenticated user](docs/images/image7.png)

## Home

The Home view displays a list of songs. Every song title or cover should link to its song details view.

### Data Retrieval and Pagination

- Load 10 songs initially.
- Show a **Load more** button at the end of the list.
- Use `limit` and `offset` parameters for subsequent requests.
- Hide the button when the API reports that no more songs are available.

![Home page](docs/images/image8.png)

### Genres

Below the title, display a genre list such as Rock, Pop, Jazz, and others. Selecting a genre should trigger a filtered API request.

## Song Details

The view receives a Song ID from the route and requests the complete song from the API.

### General Information

Display at least:

- Title
- Image
- Genre
- Duration
- Publication year

The view includes two main actions:

- **Play:** replace the current queue and start the selected song.
- **Add to playlist:** available only to authenticated users.

Selecting **Add to playlist** should open a modal containing the user's playlists. Selecting a playlist should call the API, add the song, and close the modal automatically.

![Song details page](docs/images/image9.png)

### More from This Artist

At the end of the view, retrieve five songs by the same artist.

For each song, provide:

- A **Play** button that replaces the current queue before playback.
- An **Add to playlist** button that opens the playlist modal.

## Playlists

The Playlists view is protected and provides two main functions:

1. Display the user's playlist list.
2. Create a new playlist.

Selecting a playlist navigates to its details page.

Selecting **Create new playlist** opens a modal containing title and description fields. After the API creates the playlist and returns its ID, redirect automatically to the new playlist.

New playlists do not support images and are created without one.

![Playlists page](docs/images/image10.png)

## Playlist Details

The Playlist Details view is protected and contains:

- Playlist image
- Playlist title
- Playlist description
- Complete song list

The title and description are not editable.

Available actions:

1. **Play all:** replace the queue with every song in the playlist.
2. **Delete:** delete the entire playlist.
3. **Play:** play a specific song.
4. **X:** remove a specific song from the playlist.

## Profile

The protected Profile view displays:

- Full name
- Username
- Description
- Logout button
- List of posts created by the user

Logging out should end the session and redirect the user to the Login view.

## Feed

The Feed view is optional and provides an additional level of quality.

It displays songs shared by the current user and other users. A shared song can include an emotion and text displayed below the song.

### Data Retrieval and Pagination

- Load 10 posts initially.
- Show **Load more** at the end of the list.
- Use `limit` and `offset` for new requests.
- Hide **Load more** when the API reports that all posts have loaded.

### Creating a Post

Create a post only from the music player share button. This button is visible only to authenticated users.

Selecting it opens a modal showing the current song. The user can choose an emotion and enter a personalized message. The available emotions are listed in the **Create Feed Post** API endpoint documentation.

## State Management with Pinia

Pinia manages centralized application state in Vue 3 and replaces Vuex.

Install it with npm:

```bash
npm install pinia
```

Register Pinia in `src/main.js`:

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const pinia = createPinia()

createApp(App)
  .use(pinia)
  .mount('#app')
```

Consider creating stores with explicit getters and actions so components share one source of truth.

## Routing with Vue Router

Vue Router provides SPA navigation, nested views, and dynamic routes.

Install it with npm:

```bash
npm install vue-router
```

Create a router configuration:

```javascript
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Route1 from '../views/Route1.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/route-1',
    name: 'Route1',
    component: Route1,
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
```

Register the router in `src/main.js`:

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App)
  .use(router)
  .mount('#app')
```

Render matched routes in `App.vue`:

```vue
<template>
  <div id="app">
    <router-view />
  </div>
</template>
```

Official documentation:

<https://router.vuejs.org/installation.html>

## Presentation Video

Along with the application, provide a presentation video containing:

- 30 seconds: introduction
- 30 seconds: application structure
- 1 minute: components and the Pinia store
- 1.5 minutes: application testing and navigation
- 1.5 minutes: problems and limitations found during development

The video must:

1. Show the slides, source code, or running application.
2. Include webcam video in the lower-right corner.
3. Be no longer than five minutes.
4. Have a minimum resolution of 720p.
5. Be uploaded to the virtual classroom or made available through a private cloud or YouTube link if the classroom upload is not possible.

## Project Structure

```text
.
├── api/
│   ├── index.js
│   └── placeholder.mp3
├── docs/
│   └── images/
│       ├── image1.png
│       ├── image2.png
│       ├── image3.png
│       ├── image4.png
│       ├── image5.png
│       ├── image6.png
│       ├── image7.png
│       ├── image8.png
│       ├── image9.png
│       └── image10.png
├── musikuoc/
│   ├── public/
│   ├── src/
│   │   ├── styles/
│   │   ├── views/
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── styles/
```
