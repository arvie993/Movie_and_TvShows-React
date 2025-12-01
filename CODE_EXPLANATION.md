# Code Explanation

This document provides an overview of the codebase structure and key components of the Movie Reviews App.

## Project Structure

The project is divided into two main directories:
- **`client/`**: Contains the React frontend application.
- **`server/`**: Contains the Node.js/Express backend API.

## Server Side (`server/`)

### `index.js`
This is the main entry point for the backend application.
- **Database Connection**: Configures and connects to the PostgreSQL database using the `pg` client.
- **Middleware**: Sets up `cors` to allow requests from the frontend and `express.json()` for parsing JSON bodies.
- **Helper Functions**:
  - `fetchPosterUrl(title, type)`: Attempts to fetch a poster image URL from an external source (IMDb suggestion API) based on the title. It includes a fallback mechanism (`getPosterUrl`) if the fetch fails or times out.
- **API Endpoints**:
  - `GET /api/movies` & `GET /api/tvshows`: Retrieves items from the database. Supports sorting via query parameters (`?sort=rating|title|recency`).
  - `POST /api/movies` & `POST /api/tvshows`: Adds a new item. It automatically calls `fetchPosterUrl` to populate the `poster_url` field.
  - `PUT /api/movies/:id` & `PUT /api/tvshows/:id`: Updates an existing item.
  - `DELETE /api/movies/:id` & `DELETE /api/tvshows/:id`: Deletes an item.

### `setup.js`
A utility script to initialize the database schema.
- Creates the `movies` and `tv_shows` tables if they do not exist.
- Defines the schema including fields for `title`, `director`/`creator`, `release_year`, `rating`, `review`, `poster_url`, and `date_watched`.

## Client Side (`client/`)

### `src/App.jsx`
The root component of the React application.
- **Routing**: Uses `react-router-dom` to define routes for Home, Add/Edit Movie, and TV Show pages.
- **Theme Management**: Implements a Dark/Light mode toggle using React Context (`ColorModeContext`) and Material UI's `ThemeProvider`.

### `src/pages/`
Contains the main view components:
- **`Home.jsx`**: Displays the grid of Movie cards. Fetches data from `GET /api/movies`.
- **`TvShows.jsx`**: Displays the grid of TV Show cards. Fetches data from `GET /api/tvshows`.
- **`AddMovie.jsx` / `AddTvShow.jsx`**: Forms for creating new entries. Sends data to the `POST` endpoints.
- **`EditMovie.jsx` / `EditTvShow.jsx`**: Forms for updating existing entries. Pre-fills data and sends updates to the `PUT` endpoints.

### `src/components/`
- **`Header.jsx`**: The navigation bar containing links to Movies and TV Shows sections and the Theme toggle button.

### `src/theme.js`
Defines the Material UI theme configuration.
- **`getTheme(mode)`**: Returns the theme object based on the selected mode ('light' or 'dark'), customizing colors for background, text, and primary/secondary actions.

## Key Concepts

### Data Flow
1. **User Interaction**: User submits a form on the client.
2. **API Call**: Axios sends an HTTP request (POST/PUT) to the Express server.
3. **Server Processing**:
   - Server receives the request.
   - If adding a new item, it attempts to fetch a poster URL.
   - Executes a SQL query to insert/update data in PostgreSQL.
4. **Response**: Server sends back the updated data or success message.
5. **UI Update**: Client receives the response and updates the UI (e.g., navigates back to the list view).

### Poster Fetching Logic
The app tries to be smart about images. Instead of requiring users to find image URLs, the server uses the `fetchPosterUrl` function in `index.js`. It queries a public suggestion API using the movie title. If a match is found, that image URL is saved to the database. This happens asynchronously during the creation process.
