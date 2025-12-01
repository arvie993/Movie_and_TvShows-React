import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

const createMoviesTableQuery = `
CREATE TABLE IF NOT EXISTS movies (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  director VARCHAR(255),
  release_year INTEGER,
  rating DECIMAL(3, 1),
  review TEXT,
  poster_url TEXT,
  date_watched DATE DEFAULT CURRENT_DATE
);
`;

const createTvShowsTableQuery = `
CREATE TABLE IF NOT EXISTS tv_shows (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  creator VARCHAR(255),
  release_year INTEGER,
  rating DECIMAL(3, 1),
  review TEXT,
  poster_url TEXT,
  date_watched DATE DEFAULT CURRENT_DATE
);
`;

async function setupDatabase() {
  try {
    await db.connect();
    console.log("Connected to database...");

    await db.query(createMoviesTableQuery);
    console.log("Table 'movies' created successfully (or already exists).");

    await db.query(createTvShowsTableQuery);
    console.log("Table 'tv_shows' created successfully (or already exists).");

  } catch (err) {
    console.error("Error setting up database:", err);
  } finally {
    await db.end();
    console.log("Disconnected from database.");
  }
}

setupDatabase();
