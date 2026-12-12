import { mockMovies, mockShows, mockBookings, mockUsers } from './mockData';

const KEYS = {
  MOVIES: 'qs_movies_v2',
  SHOWS: 'qs_shows_v2',
  BOOKINGS: 'qs_bookings_v2',
  USERS: 'qs_users_v2',
};

export const getStoredMovies = () => {
  if (typeof window === 'undefined') return mockMovies;
  const data = localStorage.getItem(KEYS.MOVIES);
  if (!data) {
    localStorage.setItem(KEYS.MOVIES, JSON.stringify(mockMovies));
    return mockMovies;
  }
  return JSON.parse(data);
};

export const saveStoredMovies = (movies) => {
  localStorage.setItem(KEYS.MOVIES, JSON.stringify(movies));
};

export const getStoredShows = () => {
  if (typeof window === 'undefined') return mockShows;
  const data = localStorage.getItem(KEYS.SHOWS);
  if (!data) {
    localStorage.setItem(KEYS.SHOWS, JSON.stringify(mockShows));
    return mockShows;
  }
  return JSON.parse(data);
};

export const saveStoredShows = (shows) => {
  localStorage.setItem(KEYS.SHOWS, JSON.stringify(shows));
};

export const getStoredBookings = () => {
  if (typeof window === 'undefined') return mockBookings;
  const data = localStorage.getItem(KEYS.BOOKINGS);
  if (!data) {
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(mockBookings));
    return mockBookings;
  }
  return JSON.parse(data);
};

export const saveStoredBookings = (bookings) => {
  localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
};

export const getStoredUsers = () => {
  if (typeof window === 'undefined') return mockUsers;
  const data = localStorage.getItem(KEYS.USERS);
  if (!data) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(mockUsers));
    return mockUsers;
  }
  return JSON.parse(data);
};

export const saveStoredUsers = (users) => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};