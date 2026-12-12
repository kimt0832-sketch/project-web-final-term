'use client';

import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

export default function MovieCard({ movie }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/movies/${movie._id}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-3 transition hover:-translate-y-1 hover:border-[#F84464]/50"
    >
      <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-black">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-3 truncate text-sm font-semibold text-white">{movie.title}</h3>
      <p className="mt-1 truncate text-xs text-gray-400">
        {movie.releaseDate?.slice(0, 4)} • {movie.genre?.slice(0, 2).join(' | ')} • {movie.duration}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/movies/${movie._id}`);
          }}
          className="rounded-full bg-[#F84464] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#e03554]"
        >
          Xem thêm
        </button>
        <span className="flex items-center gap-1 text-xs font-medium text-gray-300">
          <Star className="fill-[#F84464] text-[#F84464]" size={13} /> {movie.rating}
        </span>
      </div>
    </div>
  );
}