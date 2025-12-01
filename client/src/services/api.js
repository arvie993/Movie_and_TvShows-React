import axios from 'axios';

const API_URL = 'http://localhost:3003/api';

export const getMovies = async (sort = 'recency') => {
  try {
    const response = await axios.get(`${API_URL}/movies?sort=${sort}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export const getMovie = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/movies/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie with id ${id}:`, error);
    throw error;
  }
};

export const addMovie = async (movieData) => {
  try {
    const response = await axios.post(`${API_URL}/movies`, movieData);
    return response.data;
  } catch (error) {
    console.error('Error adding movie:', error);
    throw error;
  }
};

export const updateMovie = async (id, movieData) => {
  try {
    const response = await axios.put(`${API_URL}/movies/${id}`, movieData);
    return response.data;
  } catch (error) {
    console.error(`Error updating movie with id ${id}:`, error);
    throw error;
  }
};

export const deleteMovie = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/movies/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting movie with id ${id}:`, error);
    throw error;
  }
};

// TV Shows API

export const getTvShows = async (sort = 'recency') => {
  try {
    const response = await axios.get(`${API_URL}/tvshows?sort=${sort}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching TV shows:', error);
    throw error;
  }
};

export const getTvShow = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/tvshows/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching TV show with id ${id}:`, error);
    throw error;
  }
};

export const addTvShow = async (showData) => {
  try {
    const response = await axios.post(`${API_URL}/tvshows`, showData);
    return response.data;
  } catch (error) {
    console.error('Error adding TV show:', error);
    throw error;
  }
};

export const updateTvShow = async (id, showData) => {
  try {
    const response = await axios.put(`${API_URL}/tvshows/${id}`, showData);
    return response.data;
  } catch (error) {
    console.error(`Error updating TV show with id ${id}:`, error);
    throw error;
  }
};

export const deleteTvShow = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/tvshows/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting TV show with id ${id}:`, error);
    throw error;
  }
};
