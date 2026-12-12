'use client';

import { useState, useEffect } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { getMovies } from '@/services/movieService';
import { getYoutubeEmbedUrl } from '@/utils/youtubeHelper';
import MovieBanner from './MovieBanner';
import MovieCard from './MovieCard';

export default function HomeClient({ initialMovies = [] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [activeTrailer, setActiveTrailer] = useState(initialMovies[0] || null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getMovies().then((res) => {
      if (res.success && res.movies.length > 0) {
        setMovies(res.movies);
        setActiveTrailer((prev) => prev || res.movies[0]);
      }
    });
  }, []);

  const displayedMovies = showAll ? movies : movies.slice(0, 8);

  return (
    <div>
      <MovieBanner movie={movies[0]} />

      {/* Đang chiếu */}
      <section id="now-showing" className="mx-auto max-w-6xl px-8 py-14">
        <div className="mb-7 flex items-center justify-between">
          <h2 className="text-base font-semibold">Đang chiếu</h2>
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-1 text-xs text-gray-400 transition hover:text-white"
          >
            {showAll ? 'Rút gọn' : 'Xem thêm'} <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedMovies.map((m) => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="rounded-md bg-[#F84464] px-7 py-2.5 text-xs font-medium transition hover:bg-[#e03554]"
          >
            {showAll ? 'Rút gọn' : 'Xem thêm'}
          </button>
        </div>
      </section>

      {/* Trailers */}
      {activeTrailer && (
        <section id="trailers" className="mx-auto max-w-4xl px-8 py-12">
          <h2 className="mb-6 text-base font-semibold">Trailers</h2>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-2xl">
            <iframe
              key={activeTrailer._id}
              src={getYoutubeEmbedUrl(activeTrailer.trailerUrl).replace('autoplay=1', 'autoplay=0')}
              title={activeTrailer.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full border-0 bg-black"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {movies.slice(0, 5).map((m) => (
              <button
                key={m._id}
                onClick={() => setActiveTrailer(m)}
                className={`group relative overflow-hidden rounded-xl border-2 transition ${
                  activeTrailer._id === m._id
                    ? 'scale-105 border-[#F84464]'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img src={m.posterUrl} alt={m.title} className="h-20 w-32 object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                    <Play className="fill-white text-white" size={12} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}