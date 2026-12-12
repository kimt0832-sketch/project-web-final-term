import api from './api';
import {
  getStoredMovies,
  saveStoredMovies,
  getStoredShows,
  saveStoredShows,
  getStoredBookings,
  getStoredUsers,
} from '@/utils/storageHelper';
import { ALL_ACTORS } from '@/utils/mockData';

// GET /api/admin/dashboard
export const getAdminDashboard = async () => {
  const movies = getStoredMovies();
  const bookings = getStoredBookings().filter((b) => b.status !== 'cancelled');
  const users = getStoredUsers();

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  return {
    success: true,
    stats: {
      totalBookings: bookings.length,
      totalRevenue,
      activeMovies: movies.length,
      totalUsers: users.length,
    },
    activeMovies: movies,
  };
};

// POST /api/admin/movies
export const createMovie = async (movieData) => {
  const movies = getStoredMovies();
  const newMovie = {
    _id: `m_${Date.now()}`,
    title: movieData.title,
    description: movieData.description,
    genre: Array.isArray(movieData.genre)
      ? movieData.genre
      : String(movieData.genre)
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean),
    duration: movieData.duration || '2h 05m',
    releaseDate: movieData.releaseDate || '2026-12-15',
    rating: Number(movieData.rating) || 4.5,
    posterUrl: movieData.posterUrl,
    bannerUrl: movieData.bannerUrl || movieData.posterUrl,
    trailerUrl: movieData.trailerUrl || 'https://www.youtube.com/watch?v=d96cjJhvlMA',
    cast: ALL_ACTORS.slice(0, 5),
  };

  saveStoredMovies([newMovie, ...movies]);
  return { success: true, movie: newMovie };
};

// PUT /api/admin/movies/:id
export const updateMovie = async (id, movieData) => {
  const movies = getStoredMovies();
  const idx = movies.findIndex((m) => m._id === id);
  if (idx === -1) throw { response: { data: { message: 'Không tìm thấy phim' } } };

  movies[idx] = { ...movies[idx], ...movieData };
  saveStoredMovies(movies);
  return { success: true, movie: movies[idx] };
};

// DELETE /api/admin/movies/:id
export const deleteMovie = async (id) => {
  const movies = getStoredMovies().filter((m) => m._id !== id);
  saveStoredMovies(movies);
  return { success: true, message: 'Đã xóa phim' };
};

// POST /api/admin/shows
export const createShow = async ({ movieId, showDate, showTime, price }) => {
  const shows = getStoredShows();
  const newShow = {
    _id: `s_${Date.now()}`,
    movie: movieId,
    showDate,
    showTime,
    price: Number(price),
    occupiedSeats: [],
  };

  saveStoredShows([newShow, ...shows]);
  return { success: true, show: newShow };
};

// GET /api/admin/shows (Populate movie)
export const getAdminShows = async () => {
  const movies = getStoredMovies();
  const shows = getStoredShows().map((s) => {
    const mId = typeof s.movie === 'object' ? s.movie._id : s.movie;
    const movieObj = movies.find((m) => m._id === mId) || { title: 'Phim đã xóa' };
    return { ...s, movie: movieObj };
  });

  return { success: true, shows };
};

// DELETE /api/admin/shows/:id
export const deleteShow = async (id) => {
  const shows = getStoredShows().filter((s) => s._id !== id);
  saveStoredShows(shows);
  return { success: true, message: 'Đã xóa suất chiếu' };
};

// GET /api/admin/bookings (Populate user, show, show.movie)
export const getAdminBookings = async () => {
  const bookings = getStoredBookings();
  return { success: true, bookings };
};