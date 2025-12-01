import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box, FormControl, InputLabel, Select, MenuItem, CircularProgress, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { getMovies, deleteMovie } from '../services/api';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('recency');
  const [error, setError] = useState(null);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await getMovies(sort);
      setMovies(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch movies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [sort]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie review?')) {
      try {
        await deleteMovie(id);
        setMovies(movies.filter(movie => movie.id !== id));
      } catch (err) {
        console.error('Error deleting movie:', err);
        alert('Failed to delete movie');
      }
    }
  };

  const handleSortChange = (event) => {
    setSort(event.target.value);
  };

  if (loading && movies.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" variant="h6" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Movie Reviews
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" component={RouterLink} to="/add">
            Add Movie
          </Button>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel id="sort-select-label">Sort By</InputLabel>
          <Select
            labelId="sort-select-label"
            id="sort-select"
            value={sort}
            label="Sort By"
            onChange={handleSortChange}
          >
            <MenuItem value="recency">Recency</MenuItem>
            <MenuItem value="rating">Rating</MenuItem>
            <MenuItem value="title">Title</MenuItem>
          </Select>
        </FormControl>
        </Box>
      </Box>

      {movies.length === 0 ? (
        <Typography align="center" variant="h6" color="text.secondary">
          No movie reviews yet. Add one to get started!
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item key={movie.id} xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <MovieCard movie={movie} onDelete={handleDelete} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Home;
