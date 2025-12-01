CREATE TABLE movies (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  director VARCHAR(255),
  release_year INTEGER,
  rating DECIMAL(3, 1),
  review TEXT,
  poster_url TEXT,
  date_watched DATE DEFAULT CURRENT_DATE
);

CREATE TABLE tv_shows (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  creator VARCHAR(255),
  release_year INTEGER,
  rating DECIMAL(3, 1),
  review TEXT,
  poster_url TEXT,
  date_watched DATE DEFAULT CURRENT_DATE
);
