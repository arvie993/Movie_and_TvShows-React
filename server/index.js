import express from "express";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const port = 3003; // Different port from book-notes

// PostgreSQL database configuration
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

// Connect to the database
db.connect()
  .then(() => console.log('Connected to PostgreSQL database'))
  .catch(err => console.error('Database connection error:', err.stack));

// Middleware configuration
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper to get a placeholder poster if none provided
function getPosterUrl(title) {
    // Using a placeholder service for now as we don't have a free movie API key handy
    // In a real app, you'd use OMDB or TMDB API here
    return `https://placehold.co/400x600?text=${encodeURIComponent(title)}`;
}

async function fetchPosterUrl(title, type = 'movie') {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout

    const query = encodeURIComponent(title);
    const firstChar = title.trim().charAt(0).toLowerCase();
    const response = await fetch(`https://v2.sg.media-imdb.com/suggestion/${firstChar}/${query}.json`, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    const data = await response.json();
    
    if (data.d && data.d.length > 0) {
      const targetTypes = type === 'tv' ? ['tvSeries', 'tvMiniSeries'] : ['movie'];
      const result = data.d.find(item => item.i && item.i.imageUrl && targetTypes.includes(item.qid));
      const finalResult = result || data.d.find(item => item.i && item.i.imageUrl);
      
      if (finalResult) {
        return finalResult.i.imageUrl;
      }
    }
  } catch (err) {
    console.error("Error fetching poster from IMDb:", err.message);
  }
  return getPosterUrl(title);
}

/**
 * GET /api/movies - Get all movies
 */
app.get("/api/movies", async (req, res) => {
  try {
    const sort = req.query.sort || "recency";
    let query = "SELECT * FROM movies";

    switch (sort) {
      case "rating":
        query += " ORDER BY rating DESC, date_watched DESC";
        break;
      case "title":
        query += " ORDER BY title ASC";
        break;
      case "recency":
      default:
        query += " ORDER BY date_watched DESC";
        break;
    }

    const result = await db.query(query);
    
    // If poster_url is missing in DB, we could generate one on the fly, 
    // but ideally it should be stored. For now, let's just return what's in DB
    // or fallback if null.
    const movies = result.rows.map(movie => ({
      ...movie,
      poster_url: movie.poster_url || getPosterUrl(movie.title)
    }));

    res.json(movies);
  } catch (err) {
    console.error("Error fetching movies:", err);
    res.status(500).json({ error: "Error loading movies from database" });
  }
});

/**
 * GET /api/movies/:id - Get a single movie
 */
app.get("/api/movies/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("SELECT * FROM movies WHERE id = $1", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const movie = result.rows[0];
    movie.poster_url = movie.poster_url || getPosterUrl(movie.title);

    res.json(movie);
  } catch (err) {
    console.error("Error fetching movie:", err);
    res.status(500).json({ error: "Error loading movie from database" });
  }
});

/**
 * POST /api/movies - Add a new movie
 */
app.post("/api/movies", async (req, res) => {
  const { title, director, release_year, rating, review, poster_url, date_watched } = req.body;

  try {
    const finalPosterUrl = poster_url || await fetchPosterUrl(title, 'movie');

    const result = await db.query(
      "INSERT INTO movies (title, director, release_year, rating, review, poster_url, date_watched) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
      [title, director, release_year, rating, review, finalPosterUrl, date_watched || new Date()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding movie:", err);
    res.status(500).json({ error: "Error adding movie" });
  }
});

/**
 * PUT /api/movies/:id - Update a movie
 */
app.put("/api/movies/:id", async (req, res) => {
  const id = req.params.id;
  const { title, director, release_year, rating, review, poster_url, date_watched } = req.body;

  try {
    const result = await db.query(
      "UPDATE movies SET title = $1, director = $2, release_year = $3, rating = $4, review = $5, poster_url = $6, date_watched = $7 WHERE id = $8 RETURNING *",
      [title, director, release_year, rating, review, poster_url, date_watched, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating movie:", err);
    res.status(500).json({ error: "Error updating movie" });
  }
});

/**
 * DELETE /api/movies/:id - Delete a movie
 */
app.delete("/api/movies/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("DELETE FROM movies WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    console.error("Error deleting movie:", err);
    res.status(500).json({ error: "Error deleting movie" });
  }
});

/**
 * GET /api/tvshows - Get all TV shows
 */
app.get("/api/tvshows", async (req, res) => {
  try {
    const sort = req.query.sort || "recency";
    let query = "SELECT * FROM tv_shows";

    switch (sort) {
      case "rating":
        query += " ORDER BY rating DESC, date_watched DESC";
        break;
      case "title":
        query += " ORDER BY title ASC";
        break;
      case "recency":
      default:
        query += " ORDER BY date_watched DESC";
        break;
    }

    const result = await db.query(query);
    
    const tvShows = result.rows.map(show => ({
      ...show,
      poster_url: show.poster_url || getPosterUrl(show.title)
    }));

    res.json(tvShows);
  } catch (err) {
    console.error("Error fetching TV shows:", err);
    res.status(500).json({ error: "Error loading TV shows from database" });
  }
});

/**
 * GET /api/tvshows/:id - Get a single TV show
 */
app.get("/api/tvshows/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("SELECT * FROM tv_shows WHERE id = $1", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "TV show not found" });
    }

    const show = result.rows[0];
    show.poster_url = show.poster_url || getPosterUrl(show.title);

    res.json(show);
  } catch (err) {
    console.error("Error fetching TV show:", err);
    res.status(500).json({ error: "Error loading TV show from database" });
  }
});

/**
 * POST /api/tvshows - Add a new TV show
 */
app.post("/api/tvshows", async (req, res) => {
  const { title, creator, release_year, rating, review, poster_url, date_watched } = req.body;

  try {
    const finalPosterUrl = poster_url || await fetchPosterUrl(title, 'tv');

    const result = await db.query(
      "INSERT INTO tv_shows (title, creator, release_year, rating, review, poster_url, date_watched) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
      [title, creator, release_year, rating, review, finalPosterUrl, date_watched || new Date()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding TV show:", err);
    res.status(500).json({ error: "Error adding TV show" });
  }
});

/**
 * PUT /api/tvshows/:id - Update a TV show
 */
app.put("/api/tvshows/:id", async (req, res) => {
  const id = req.params.id;
  const { title, creator, release_year, rating, review, poster_url, date_watched } = req.body;

  try {
    const result = await db.query(
      "UPDATE tv_shows SET title = $1, creator = $2, release_year = $3, rating = $4, review = $5, poster_url = $6, date_watched = $7 WHERE id = $8 RETURNING *",
      [title, creator, release_year, rating, review, poster_url, date_watched, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "TV show not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating TV show:", err);
    res.status(500).json({ error: "Error updating TV show" });
  }
});

/**
 * DELETE /api/tvshows/:id - Delete a TV show
 */
app.delete("/api/tvshows/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("DELETE FROM tv_shows WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "TV show not found" });
    }

    res.json({ message: "TV show deleted successfully" });
  } catch (err) {
    console.error("Error deleting TV show:", err);
    res.status(500).json({ error: "Error deleting TV show" });
  }
});

app.listen(port, () => {
  console.log(`Movie Reviews API running on port ${port}`);
});
