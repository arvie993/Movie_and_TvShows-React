import React from 'react';
import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import TvShowForm from '../components/TvShowForm';
import { addTvShow } from '../services/api';

const AddTvShow = () => {
  const navigate = useNavigate();

  const handleSubmit = async (showData) => {
    try {
      await addTvShow(showData);
      navigate('/tvshows');
    } catch (error) {
      console.error('Error adding TV show:', error);
      alert('Failed to add TV show');
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Add New TV Show Review
      </Typography>
      <TvShowForm onSubmit={handleSubmit} buttonLabel="Add TV Show" />
    </Box>
  );
};

export default AddTvShow;
