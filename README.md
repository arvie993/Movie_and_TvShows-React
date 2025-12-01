# Movie Reviews App

A full-stack web application for tracking and reviewing movies and TV shows. This application allows users to add, edit, and view their personal movie and TV show reviews, complete with ratings and posters.

## Features

- **Track Movies & TV Shows**: Maintain separate lists for movies and TV series.
- **Add & Edit Reviews**: Add new entries with titles, directors/creators, release years, ratings, and personal reviews.
- **Automatic Poster Fetching**: Attempts to automatically fetch movie/show posters using IMDb suggestion API.
- **Sorting**: Sort your collection by Rating, Title, or Recency (Date Watched).
- **Dark/Light Mode**: Toggle between dark and light themes for better viewing experience.
- **Responsive Design**: Built with Material UI for a modern, responsive interface.

## Tech Stack

### Frontend
- **React**: UI library
- **Vite**: Build tool and development server
- **Material UI (MUI)**: Component library and styling
- **React Router**: Client-side routing
- **Axios**: HTTP client

### Backend
- **Node.js & Express**: Server-side runtime and framework
- **PostgreSQL**: Relational database
- **pg**: PostgreSQL client for Node.js
- **Dotenv**: Environment variable management
- **Cors**: Cross-Origin Resource Sharing middleware

## Prerequisites

- **Node.js** (v14 or higher)
- **PostgreSQL** installed and running locally

## Setup Instructions

### 1. Database Setup

Ensure you have PostgreSQL installed and running. Create a new database for the project (e.g., `movie_reviews`).

### 2. Server Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `server` directory with your database credentials:
   ```env
   DB_USER=your_postgres_username
   DB_HOST=localhost
   DB_NAME=movie_reviews
   DB_PASSWORD=your_postgres_password
   DB_PORT=5432
   ```

4. Run the setup script to create the necessary tables:
   ```bash
   npm run setup
   ```

5. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3003`.

### 3. Client Setup

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Usage

- **Home Page**: Displays your list of movies. Use the sort dropdown to organize them.
- **TV Shows**: Switch to the TV Shows tab to manage your series.
- **Add Movie/TV Show**: Click the "Add Movie" or "Add TV Show" button to create a new entry.
- **Edit**: Click the "Edit" button on any card to update its details.
- **Theme**: Use the sun/moon icon in the header to toggle themes.
