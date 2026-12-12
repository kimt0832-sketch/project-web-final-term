import HomeClient from '@/components/movie/HomeClient';
import { mockMovies } from '@/utils/mockData';

async function fetchMoviesISR() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  try {
    const res = await fetch(`${apiUrl}/movies`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return mockMovies;
    const data = await res.json();
    return data.success && data.movies?.length ? data.movies : mockMovies;
  } catch {
    return mockMovies;
  }
}

export default async function HomePage() {
  const movies = await fetchMoviesISR();
  return <HomeClient initialMovies={movies} />;
}