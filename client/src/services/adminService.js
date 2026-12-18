import api from './api';

export const getAdminDashboard = async () => {
  const { data } = await api.get('/admin/dashboard');
  return data;
};

export const createMovie = async (movieData) => {
  const { data } = await api.post('/admin/movies', movieData);
  return data;
};

export const updateMovie = async (id, movieData) => {
  const { data } = await api.put(`/admin/movies/${id}`, movieData);
  return data;
};

export const deleteMovie = async (id) => {
  const { data } = await api.delete(`/admin/movies/${id}`);
  return data;
};

export const createShow = async ({ movieId, showDate, showTime, price }) => {
  const { data } = await api.post('/admin/shows', { movieId, showDate, showTime, price });
  return data;
};

export const getAdminShows = async () => {
  const { data } = await api.get('/admin/shows');
  return data;
};

export const deleteShow = async (id) => {
  const { data } = await api.delete(`/admin/shows/${id}`);
  return data;
};

export const getAdminBookings = async () => {
  const { data } = await api.get('/admin/bookings');
  return data;
};