import React, { useState, useEffect } from 'react';
import { Typography, Box, CircularProgress } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import TvShowForm from '../components/TvShowForm';
import { getTvShow, updateTvShow } from '../services/api';

const EditTvShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const data = await getTvShow(id);
        setShow(data);
      } catch (err) {
        setError('Failed to fetch TV show details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchShow();
  }, [id]);

  const handleSubmit = async (showData) => {
    try {
      await updateTvShow(id, showData);
      navigate('/tvshows');
    } catch (error) {
      console.error('Error updating TV show:', error);
      alert('Failed to update TV show');
    }
  };

  if (loading) {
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
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Edit TV Show Review
      </Typography>
      <TvShowForm 
        initialData={show} 
        onSubmit={handleSubmit} 
        buttonLabel="Update TV Show" 
      />
    </Box>
  );
};

export default EditTvShow;
