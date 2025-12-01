import React from 'react';
import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { addMovie } from '../services/api';

const AddMovie = () => {
  const navigate = useNavigate();

  const handleSubmit = async (movieData) => {
    try {
      await addMovie(movieData);
      navigate('/');
    } catch (error) {
      console.error('Error adding movie:', error);
      alert('Failed to add movie');
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Add New Movie Review
      </Typography>
      <MovieForm onSubmit={handleSubmit} buttonLabel="Add Movie" />
    </Box>
  );
};

export default AddMovie;
