import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box, FormControl, InputLabel, Select, MenuItem, CircularProgress, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import TvShowCard from '../components/TvShowCard';
import { getTvShows, deleteTvShow } from '../services/api';

const TvShows = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('recency');
  const [error, setError] = useState(null);

  const fetchShows = async () => {
    try {
      setLoading(true);
      const data = await getTvShows(sort);
      setShows(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch TV shows. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShows();
  }, [sort]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this TV show review?')) {
      try {
        await deleteTvShow(id);
        setShows(shows.filter(show => show.id !== id));
      } catch (err) {
        console.error('Error deleting TV show:', err);
        alert('Failed to delete TV show');
      }
    }
  };

  const handleSortChange = (event) => {
    setSort(event.target.value);
  };

  if (loading && shows.length === 0) {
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
          My TV Show Reviews
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" component={RouterLink} to="/add-tvshow">
            Add TV Show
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

      {shows.length === 0 ? (
        <Typography align="center" variant="h6" color="text.secondary">
          No TV show reviews yet. Add one to get started!
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {shows.map((show) => (
            <Grid item key={show.id} xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <TvShowCard show={show} onDelete={handleDelete} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default TvShows;
