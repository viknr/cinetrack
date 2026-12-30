# CineTrack

CineTrack is a responsive film watchlist built with React, TypeScript and Vite. Users can discover films, manage a personal watchlist, mark films as watched and rate them. A separate TV catalogue provides season and episode guides. The app uses React Router for navigation and Zustand for shared collection state.

## Setup and installation

Install Node.js 22 and npm, then open a terminal in the project folder.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Create a demo account with a password you do not use elsewhere. To stop the development server, press Control+C in the terminal.

```bash
npm run build   # Type-check and create the production build
npm run preview # Preview the production build locally
npm test        # Run the automated tests
```

## Deployment

The deployed app is at [CineTrack on GitHub Pages](https://viknr.github.io/cinetrack/). The [source repository](https://github.com/viknr/cinetrack) contains a GitHub Actions workflow that builds and publishes the site from `main`. Vite uses `/cinetrack/` as the production base path. React Router's `HashRouter` keeps route navigation working on static hosting.

## Features

- Dashboard with a featured film carousel and personal collection statistics.
- Discover search for films and TV series, with posters and detail pages.
- Film details with synopsis, director and cast, plus expandable TV seasons and episode descriptions.
- Create, read, edit and delete collection entries, with confirmation before deletion.
- Move films between watchlist and watched views and record personal ratings out of 10.
- Simulated registration, sign-in, sign-out and protected routes.
- Responsive layouts, labelled forms, keyboard controls and reusable components.

## JSON data and routes

`public/data/movies.json` contains ten film records. Each includes an ID, title, year, genre, rating, runtime, poster information, synopsis, director and cast. `fetchMovieCatalogue()` in `src/services/movieData.ts` loads the file with `fetch()`.

`public/data/series.json` contains series records with cast, poster, overview and a nested list of seasons. Each season contains episodes with titles, dates, runtimes and descriptions. `src/services/seriesData.ts` loads the file. The catalogues are local static assets, so browsing does not require an API key. Poster images are hosted by the original providers.

Film information and artwork are credited to [TMDB](https://www.themoviedb.org/). Series and episode information is credited to [TVmaze](https://www.tvmaze.com/) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Routes include the dashboard (`/#/`), Discover (`/#/discover`), watchlist (`/#/watchlist`), watched films (`/#/watched`), film details (`/#/movies/:movieId`), catalogue film details (`/#/discover/movies/:catalogueMovieId`) and series guides (`/#/discover/series/:seriesId`). Unknown routes show a not-found page.

## Authentication and security

Authentication is a coursework simulation. Accounts and collections are stored in the current browser's local storage. Passwords are converted to salted PBKDF2 verifiers before storage. A generated demo token is stored with the session in local storage and used to gate routes. Signing out removes the session.

Local storage is readable by JavaScript running on the same origin. An XSS vulnerability could expose the token and stored account data. A person with access to browser storage can also modify the session, so route protection provides no server-side security. A production service would need server-side authentication and authorization, secure session handling and protection against XSS. Do not enter real credentials into the demo.

## State and reusable components

The Zustand store in `src/stores/movieStore.ts` manages the active account, collection, loading and error state, and collection actions. Each account's collection is saved under a separate local-storage key. React `useState` handles temporary UI state such as open forms and search text. Personal ratings are stored separately from catalogue ratings.

`MovieCard`, `MoviePoster`, `RatingStars`, `EmptyState`, `SectionHeading` and `ProtectedRoute` share presentation or behaviour across the app. Typed props describe the data and callbacks each component expects.

## Automated testing

Run `npm test` to execute the Vitest suite. Run `npm test -- --reporter=verbose` to display individual test names, or `npm run test:watch` while developing. The suite uses React Testing Library and covers form validation, sign-up, protected routes, ratings, collection operations and account separation. Test configuration is in `vitest.config.ts` and setup is in `src/test/setup.ts`.

## Screenshots

### Dashboard

The dashboard displays a featured film, collection statistics and personal rating information.

![CineTrack dashboard featuring Blade Runner 2049 and collection statistics](docs/screenshots/dashboard.png)

### Discover

Discover displays the local film and TV catalogue and provides a search field for finding titles.

![Discover page showing film posters and catalogue search](docs/screenshots/discover.png)

### Watchlist

The watchlist shows an empty state for a new account and offers a link to explore films.

![Empty watchlist with an Explore movies action](docs/screenshots/watchlist.png)

## Reflection

I built CineTrack to explore how a small React application can bring together routing, forms, shared state and data loading. A film watchlist gave me a clear set of actions to implement. Users can discover a title, save it, mark it as watched and give it a personal rating. I also included a TV guide so viewers can browse seasons and episode descriptions.

One challenge was keeping the catalogue separate from each account's collection. When search state was shared between pages, a collection could show fewer items than the dashboard count suggested. Separating Discover search from collection search made the behaviour easier to follow. I used Zustand for the collection and React state for temporary controls such as forms and search inputs.

Another challenge was deploying to static hosting. The application reads JSON files through fetch and uses hash routes so links continue to work on GitHub Pages. I moved film metadata into the local catalogue to avoid putting a TMDB API key in the browser bundle. Poster images still come from external image hosts.

The episode guide also showed me how nested data can be presented without overwhelming the page. I used expandable season sections so someone can choose a season and read its episode descriptions. Keeping the series data in a separate JSON file made the film catalogue easier to maintain.

The sign-in flow helped me understand the limits of client-side authentication. A token in local storage can be read by injected JavaScript, and browser data can be changed by the user. The demo therefore uses simulated sessions and warns against entering real credentials. With more time, I would explore a secure server-backed session and improve accessibility through more keyboard and screen-reader testing.

## AI use declaration

ChatGPT and Codex were used throughout development to help with styling, routing, authentication simulation, tests, deployment configuration, and to review the coursework requirements and draft documentation. AI was used to support the development of the code and documentation throughout the project. Approximately 30% of the submitted code was developed with AI assistance. I am responsible for reviewing and understanding the submitted work, including the implementation decisions and limitations outlined above.
