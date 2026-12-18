import api from './api';

export const getShowsByMovie = async (movieId, date = '') => {
  const { data } = await api.get(`/shows/${movieId}`, {
    params: date ? { date } : undefined,
  });
  return data;
};

export const getShowById = async (showId) => {
  const { data } = await api.get(`/shows/single/${showId}`);
  return data;
};