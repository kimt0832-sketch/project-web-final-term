'use client';

import { useRouter } from 'next/navigation';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function MovieBanner({ movie }) {
  const router = useRouter();
  if (!movie) return null;

  return (
    <section
      className="relative -mt-20 flex min-h-[82vh] items-center bg-cover bg-center px-8 md:px-16"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(9,9,11,0.92) 25%, rgba(9,9,11,0.35) 65%, rgba(9,9,11,0.7)), linear-gradient(to top, #09090B 5%, transparent 35%), url(${movie.bannerUrl})`,
      }}
    >
      <div className="max-w-lg pt-16">
        <div className="mb-3 inline-flex items-center gap-1 text-xs font-extrabold tracking-widest uppercase">
          <span className="bg-[#E62429] px-1.5 py-0.5 text-white">MARVEL</span>
          <span className="text-gray-200">STUDIOS</span>
        </div>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">{movie.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-300">
          <span>{movie.genre?.join(' | ')}</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="text-gray-400" size={14} /> {movie.releaseDate?.slice(0, 4)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="text-gray-400" size={14} /> {movie.duration}
          </span>
        </div>
        <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-gray-300 md:text-sm">
          {movie.description}
        </p>
        <button
          onClick={() => router.push(`/movies/${movie._id}`)}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F84464] px-7 py-3 text-xs font-semibold transition hover:bg-[#e03554]"
        >
          Xem thêm <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}