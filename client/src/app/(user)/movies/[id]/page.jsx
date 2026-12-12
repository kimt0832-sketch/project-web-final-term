import MovieDetailClient from '@/components/movie/MovieDetailClient';
import { mockMovies } from '@/utils/mockData';

async function fetchMovieSSR(id) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  try {
    const res = await fetch(`${apiUrl}/movies/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return mockMovies.find((m) => m._id === id) || null;
    const data = await res.json();
    return data.success ? data.movie : mockMovies.find((m) => m._id === id) || null;
  } catch {
    return mockMovies.find((m) => m._id === id) || null;
  }
}

export default async function MovieDetailPage({ params }) {
  const { id } = params;
  const movie = await fetchMovieSSR(id);
  const related = mockMovies.filter((m) => m._id !== id).slice(0, 4);

  return <MovieDetailClient movieId={id} initialMovie={movie} initialRelated={related} />;
}