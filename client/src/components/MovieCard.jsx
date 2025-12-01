import React from 'react';
import { Card, CardContent, CardMedia, Typography, Rating, Box, IconButton, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';

const MovieCard = ({ movie, onDelete }) => {
  return (
    <Card sx={{ display: 'flex', height: '100%', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', paddingTop: '150%' /* 2:3 Aspect Ratio */ }}>
        <CardMedia
          component="img"
          image={movie.poster_url}
          alt={movie.title}
          sx={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        <Box sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
          height: '50%',
        }} />
        <Chip 
          label={movie.rating} 
          color={movie.rating >= 4 ? "success" : movie.rating >= 2.5 ? "warning" : "error"}
          size="small"
          sx={{ 
            position: 'absolute', 
            top: 12, 
            right: 12, 
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }} 
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        <Typography gutterBottom variant="h6" component="div" sx={{ lineHeight: 1.2, mb: 0.5 }}>
          {movie.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
          {movie.release_year} • {movie.director}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ 
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 6,
          WebkitBoxOrient: 'vertical',
          opacity: 0.8,
          wordBreak: 'break-word'
        }}>
          {movie.review}
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <IconButton 
          component={RouterLink} 
          to={`/edit/${movie.id}`}
          size="small"
          sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          aria-label="edit"
        >
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton 
          onClick={() => onDelete(movie.id)} 
          size="small"
          sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
          aria-label="delete"
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Box>
    </Card>
  );
};

export default MovieCard;
