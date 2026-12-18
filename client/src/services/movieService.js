import api from './api';

export const getMovies = async () => {
  const { data } = await api.get('/movies');
  return data;
};

export const getMovieById = async (id) => {
  const { data } = await api.get(`/movies/${id}`);
  return data;
};