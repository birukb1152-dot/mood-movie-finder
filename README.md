# 🎬 MoodFlix — Discover Movies That Match Your Mood

<p align="center">
  <img src="public/moodflix.svg" alt="MoodFlix Logo" width="140" />
</p>

<h1 align="center">🎬 MoodFlix</h1>

<h3 align="center">Find Your Movie Mood. Discover Your Next Favorite.</h3>

<p align="center">
  Discover movies, explore different moods, and find your next favorite film.
</p>

<p align="center">
  <a href="https://birukb1152-dot.github.io/mood-movie-finder/">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_MoodFlix-blue?style=for-the-badge" alt="Live Demo" />
  </a>
  <a href="https://github.com/birukb1152-dot/mood-movie-finder">
    <img src="https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github" alt="GitHub Repository" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/TMDB-API-01B4E4?style=flat&logo=themoviedatabase&logoColor=white" alt="TMDB API" />
</p>

<p align="center">
  A modern, responsive movie discovery platform powered by the TMDB API.
</p>

---

## 📖 About the Project

**MoodFlix** is a modern movie discovery platform designed to help users discover movies based on their moods, interests, and preferences.

Instead of endlessly browsing movie catalogs, users can select a mood, explore movie recommendations, search for specific titles, apply filters, and discover detailed information about their favorite films.

Built with React and powered by The Movie Database (TMDB) API, MoodFlix combines an intuitive interface, personalized discovery features, and a responsive user experience.

## ✨ Features

### 🎭 Movie Discovery

- **Mood-Based Discovery** — Explore movies based on moods such as Happy, Sad, Hype, Chill, Romantic, and Horror.
- **Featured Movies** — Discover selected movies through an engaging featured section.
- **Progressive Movie Loading** — Automatically load additional movie pages while browsing, with a manual Load More option.
- **Advanced Filters** — Filter movies by rating, release period, and sorting preferences.

### 🔍 Search Experience

- **Movie Search** — Search for movies by title.
- **Search Overlay** — Access movie search through an interactive search interface.
- **Search History** — Keep track of recent searches and remove individual entries or clear the history.

### 🎬 Movie Details

- **Movie Information** — Explore descriptions, release dates, genres, ratings, and runtime.
- **Movie Trailers** — Find available movie trailers and watch them on YouTube.
- **Cast & Crew** — Discover actors, their roles, and directors.
- **Similar Movies** — Find movies related to the one you're viewing.
- **Watch Providers** — Explore available streaming provider information where supported.

### ❤️ Personal Movie Collection

- **Favorites System** — Save and remove favorite movies.
- **Recently Added Sorting** — View the newest favorites first.
- **Watched Movies** — Keep track of movies you've watched.
- **Undo Support** — Restore recently removed watched movies.
- **Local Storage** — Preserve favorites, watched movies, and search history in the browser.

### 🎨 User Experience

- **Midnight Cinema Theme** — A dark interface with blue, violet, and cyan accents.
- **Responsive Design** — Optimized for desktop, tablet, and mobile devices.
- **Interactive Navigation** — Navigate between discovery, favorites, watched movies, and movie details.
- **Loading States** — Clear feedback while movie data is being fetched.
- **Back to Top** — Quickly return to the top of long movie listings.

## 🛠️ Technologies Used

| Technology            | Purpose                                                |
| --------------------- | ------------------------------------------------------ |
| React 19              | Component-based user interface                         |
| Vite 7                | Development server and production build                |
| Tailwind CSS 4        | Styling and responsive design                          |
| React Router          | Application navigation                                 |
| Axios                 | HTTP requests to the TMDB API                          |
| TMDB API              | Movie information, images, and streaming provider data |
| Lucide React          | Icons                                                  |
| JavaScript            | Application logic                                      |
| Browser Local Storage | Persistent user preferences and collections            |
| Git & GitHub          | Version control and source code hosting                |
| GitHub Actions        | Automated deployment                                   |
| GitHub Pages          | Application hosting                                    |

## 🏗️ System Architecture

MoodFlix follows a component-based frontend architecture built with React. The application separates presentation, page-level functionality, shared state, API communication, and reusable utilities to keep the code organized and maintainable.

### Architecture Overview

```mermaid
flowchart TD
    A[User] --> B[React Application]
    B --> C[App.jsx - Routing]
    C --> D[Home]
    C --> E[Movie Details]
    C --> F[Favorites]
    C --> G[Watched Movies]

    B --> H[Context Providers]
    H --> I[Mood Context]
    H --> J[Discovery Context]

    D --> K[Reusable Components]
    E --> K
    F --> K
    G --> K

    D --> L[TMDB API Service]
    E --> L
    L --> M[TMDB API]

    F --> N[Local Storage Hook]
    G --> N
    N --> O[Browser Local Storage]
```

### Application Layers

| Layer | Responsibility |
|---|---|
| Pages | Manage the main application views and page-specific functionality. |
| Components | Provide reusable UI elements such as movie cards, filters, navigation, and search. |
| Context | Organize shared mood and movie discovery state. |
| Hooks | Encapsulate reusable React logic, including browser storage synchronization. |
| Services | Centralize communication with the TMDB API. |
| Utilities | Handle reusable application logic, such as streaming provider links. |

### Data Flow

1. Users interact with the application through the React interface.
2. React components and pages manage user interactions and application state.
3. The application requests movie information through the centralized TMDB service.
4. TMDB returns movie data, which is displayed through reusable components.
5. Favorites, watched movies, and search history are persisted using browser Local Storage.
6. Shared application state is organized through React Context where appropriate.

### Main Application Modules

- **Home:** Handles movie discovery, mood selection, search, filtering, and progressive movie loading.
- **Movie Details:** Displays detailed movie information, trailers, cast and crew, similar movies, and streaming provider information.
- **Favorites:** Displays saved movies and supports searching, sorting, removal, and undo functionality.
- **Watched Movies:** Maintains a separate collection of watched movies.
- **Search Overlay:** Provides an interactive movie search experience with search history.

## 🧠 Key Technical Decisions

### 1. Component-Based Architecture

React components are used to separate interface elements into reusable units. This improves maintainability, readability, and consistency across application pages.

### 2. Centralized API Communication

TMDB API requests are organized in `src/services/tmdbApi.js` instead of being duplicated throughout the application.

This makes API integration easier to maintain and allows different pages to reuse the same movie data functions.

### 3. React Context for Shared State

React Context is used to organize shared application state, including mood selection and movie discovery functionality.

This reduces unnecessary prop passing between related components.

### 4. Custom Local Storage Hook

The reusable `useLocalStorage` hook manages persistent browser data.

It supports:
- Initializing state from browser Local Storage.
- Saving state changes automatically.
- Updating state through React state updater functions.
- Synchronizing changes across components in the same browser tab.
- Listening for storage changes from other browser tabs.

### 5. Efficient Movie Discovery

Movie discovery uses paginated TMDB requests, request cancellation, duplicate prevention, and automatic loading with a manual Load More option.

The search interface also uses debouncing and request cancellation to reduce unnecessary API requests.

### 6. Client-Side Routing

React Router manages navigation between the Home, Favorites, Watched Movies, and Movie Details pages.

Hash-based routing is used to support navigation and direct page access on GitHub Pages.

### 7. Responsive User Interface

Tailwind CSS is used to create a responsive interface with reusable utility classes, consistent spacing, and the Midnight Cinema visual theme.

### 8. Automated Deployment

Vite generates the production build, while GitHub Actions automates deployment to GitHub Pages whenever changes are pushed to the `main` branch.

## 🚀 Live Demo

Experience MoodFlix:

**[🌐 Open MoodFlix](https://birukb1152-dot.github.io/mood-movie-finder/)**

**[📂 View Source Code](https://github.com/birukb1152-dot/mood-movie-finder)**

## 📸 Screenshots

### 🏠 Homepage
![MoodFlix Homepage](screenshots/homepage.png)

### 🔍 Search Experience
![MoodFlix Search](screenshots/search.png)

### 🎬 Movie Details
![Movie Details](screenshots/movie-details.png)

### ❤️ Favorites
![Favorites](screenshots/favorites.png)

### 🎞️ Watched Movies
![Watched Movies](screenshots/watched.png)


## ⚙️ Installation and Setup

Follow these steps to run MoodFlix locally.

### 1. Clone the repository

```bash
git clone https://github.com/birukb1152-dot/mood-movie-finder.git
```

### 2. Navigate to the project directory

```bash
cd mood-movie-finder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the TMDB API key

Create a `.env` file in the project's root directory.

Add your TMDB API key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

You can obtain API credentials from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api).

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 6. Build for production

```bash
npm run build
```

The production-ready files will be generated in the `dist` directory.

### 7. Preview the production build

```bash
npm run preview
```

This allows you to test the production build locally before deployment.

## 📁 Project Structure

```text
mood-movie-finder/
│
├── public/
│   └── moodflix.svg
│
├── src/
│   ├── components/
│   │   ├── FilterBar.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Loader.jsx
│   │   ├── MoodSelector.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   └── SearchOverlay.jsx
│   │
│   ├── context/
│   │   ├── DiscoveryContext.jsx
│   │   └── MoodContext.jsx
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── pages/
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   └── Watched.jsx
│   │
│   ├── services/
│   │   └── tmdbApi.js
│   │
│   ├── utils/
│   │   └── providerLinks.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🌐 Deployment

MoodFlix is deployed using **GitHub Pages** with GitHub Actions.

The deployment workflow:

1. Detects changes pushed to the `main` branch.
2. Checks out the latest source code.
3. Installs project dependencies.
4. Builds the React application using Vite.
5. Generates production files inside the `dist` directory.
6. Deploys the production build to GitHub Pages.

Every successful deployment workflow publishes the latest application version.

**Live Website:** https://birukb1152-dot.github.io/mood-movie-finder/

## 🔑 Environment Variables

MoodFlix uses the following environment variable:

| Variable            | Description                               |
| ------------------- | ----------------------------------------- |
| `VITE_TMDB_API_KEY` | TMDB API key used for movie data requests |

**Important security note:**

Never commit your real `.env` file to GitHub.

Vite exposes variables prefixed with `VITE_` in the browser's client-side JavaScript bundle. Therefore, a TMDB API key used by this frontend application is not a private server-side secret.

Protect your API credentials by monitoring usage and applying available restrictions. For stronger protection, use a backend proxy to handle API requests.

## 🙏 Acknowledgements

- [The Movie Database (TMDB)](https://www.themoviedb.org/) — For providing movie information, images, and API services.
- [Lucide](https://lucide.dev/) — For beautiful icons.
- [React](https://react.dev/) — For the UI library.
- [Vite](https://vite.dev/) — For the development and build environment.
- [Tailwind CSS](https://tailwindcss.com/) — For utility-first styling.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## 👨‍💻 Developer

**Biruk** — Software Developer | Frontend / Full-Stack Development

- **GitHub:** [@birukb1152-dot](https://github.com/birukb1152-dot)
- **Project Repository:** [MoodFlix](https://github.com/birukb1152-dot/mood-movie-finder)
- **Live Website:** [MoodFlix](https://birukb1152-dot.github.io/mood-movie-finder/)

---

<p align="center">
  Made with ❤️ and React
</p>
