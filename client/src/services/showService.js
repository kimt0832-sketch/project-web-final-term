import api from './api';
import { getStoredShows, getStoredMovies } from '@/utils/storageHelper';

// GET /api/shows/:movieId?date=YYYY-MM-DD
export const getShowsByMovie = async (movieId, date = '') => {
  const shows = getStoredShows().filter((s) => {
    const mId = typeof s.movie === 'object' ? s.movie._id : s.movie;
    return mId === movieId && (!date || s.showDate === date);
  });

  return { success: true, shows };
};

// GET /api/shows/single/:showId (Populate show.movie & trả về sameDayShows)
export const getShowById = async (showId) => {
  const allShows = getStoredShows();
  const allMovies = getStoredMovies();
  const rawShow = allShows.find((s) => s._id === showId);

  if (!rawShow) {
    return { success: false, message: 'Không tìm thấy suất chiếu' };
  }

  const movieId = typeof rawShow.movie === 'object' ? rawShow.movie._id : rawShow.movie;
  const movieObj = allMovies.find((m) => m._id === movieId) || rawShow.movie;

  const populatedShow = { ...rawShow, movie: movieObj };
  const sameDayShows = allShows.filter((s) => {
    const mId = typeof s.movie === 'object' ? s.movie._id : s.movie;
    return mId === movieId && s.showDate === rawShow.showDate;
  });

  return {
    success: true,
    show: populatedShow,
    sameDayShows,
  };
};