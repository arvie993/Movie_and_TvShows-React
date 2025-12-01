import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Rating, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const MovieForm = ({ initialData, onSubmit, buttonLabel }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    release_year: new Date().getFullYear(),
    rating: 5,
    review: '',
    poster_url: '',
    date_watched: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        // Ensure date is formatted for input type="date"
        date_watched: initialData.date_watched ? new Date(initialData.date_watched).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (event, newValue) => {
    setFormData(prev => ({
      ...prev,
      rating: newValue
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          fullWidth
        />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            label="Director"
            name="director"
            value={formData.director}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Release Year"
            name="release_year"
            type="number"
            value={formData.release_year}
            onChange={handleChange}
            fullWidth
          />
        </Box>
        <Box>
          <Typography component="legend">Rating</Typography>
          <Rating
            name="rating"
            value={Number(formData.rating)}
            precision={0.5}
            onChange={handleRatingChange}
            size="large"
          />
        </Box>
        <TextField
          label="Review"
          name="review"
          value={formData.review}
          onChange={handleChange}
          multiline
          rows={4}
          fullWidth
        />
        <TextField
          label="Poster URL (Optional)"
          name="poster_url"
          value={formData.poster_url}
          onChange={handleChange}
          fullWidth
          helperText="Leave empty to auto-generate a placeholder"
        />
        <TextField
          label="Date Watched"
          name="date_watched"
          type="date"
          value={formData.date_watched}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
          <Button variant="outlined" onClick={() => navigate('/')}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary">
            {buttonLabel}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default MovieForm;
