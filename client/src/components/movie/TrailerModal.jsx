'use client';

import { X } from 'lucide-react';
import { getYoutubeEmbedUrl } from '@/utils/youtubeHelper';

export default function TrailerModal({ isOpen, movie, onClose }) {
  if (!isOpen || !movie) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="text-sm font-semibold text-white">{movie.title} — Official Trailer</h3>
          <button onClick={onClose} className="rounded-full bg-white/10 p-1.5 text-gray-300 hover:text-white">
            <X size={18} />
          </button>
        </div>
        <iframe
          src={getYoutubeEmbedUrl(movie.trailerUrl)}
          title={movie.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full border-0 bg-black"
        />
      </div>
    </div>
  );
}