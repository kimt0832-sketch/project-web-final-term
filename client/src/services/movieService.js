import api from './api';
import { getStoredMovies } from '@/utils/storageHelper';

// GET /api/movies
export const getMovies = async () => {
  const movies = getStoredMovies();
  return { success: true, movies };
};

// GET /api/movies/:id
export const getMovieById = async (id) => {
  const movies = getStoredMovies();
  const movie = movies.find((m) => m._id === id);
  if (!movie) {
    return { success: false, message: 'Không tìm thấy phim' };
  }
  return { success: true, movie };
};