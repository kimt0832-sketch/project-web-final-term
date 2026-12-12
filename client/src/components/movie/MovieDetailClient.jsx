'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Play, Heart, ArrowRight } from 'lucide-react';
import { getMovieById, getMovies } from '@/services/movieService';
import { getShowsByMovie } from '@/services/showService';
import MovieCard from './MovieCard';
import TrailerModal from './TrailerModal';
import DatePicker from '@/components/booking/DatePicker';
import NotificationModal from '@/components/common/NotificationModal';

const formatDatePill = (dateStr) => {
  const dateObj = new Date(`${dateStr}T00:00:00`);
  const label = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const day = String(dateObj.getDate()).padStart(2, '0');
  return { label, day, value: dateStr };
};

export default function MovieDetailClient({ movieId, initialMovie, initialRelated = [] }) {
  const router = useRouter();
  const [movie, setMovie] = useState(initialMovie);
  const [relatedMovies, setRelatedMovies] = useState(initialRelated);
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [shows, setShows] = useState([]);
  const [openTrailer, setOpenTrailer] = useState(false);
  const [notice, setNotice] = useState({ open: false, title: '', message: '' });
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const favs = JSON.parse(localStorage.getItem('quickshow_favorites') || '[]');
    setLiked(favs.includes(movieId));

    getMovieById(movieId).then((res) => res.success && setMovie(res.movie));
    getMovies().then((res) => {
      if (res.success) {
        setRelatedMovies(res.movies.filter((m) => m._id !== movieId).slice(0, 4));
      }
    });

    getShowsByMovie(movieId, '').then((res) => {
      if (res.success) {
        const uniqueDates = [...new Set(res.shows.map((s) => s.showDate))].sort();
        const formatted = uniqueDates.map(formatDatePill);
        setAvailableDates(formatted);
        setSelectedDate(formatted[0]?.value || '');
      }
    });
  }, [movieId]);

  useEffect(() => {
    if (!selectedDate) {
      setShows([]);
      return;
    }
    getShowsByMovie(movieId, selectedDate).then((res) => res.success && setShows(res.shows));
  }, [movieId, selectedDate]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('quickshow_favorites') || '[]');
    const updated = favs.includes(movieId) ? favs.filter((item) => item !== movieId) : [...favs, movieId];
    localStorage.setItem('quickshow_favorites', JSON.stringify(updated));
    setLiked(!liked);
  };

  const handleBookNow = () => {
    if (shows.length === 0) {
      setNotice({
        open: true,
        title: 'Chưa có suất chiếu',
        message: 'Phim này hiện chưa có suất chiếu nào được mở bán.',
      });
      return;
    }
    router.push(`/booking/${shows[0]._id}`);
  };

  if (!movie) return <div className="p-16 text-center text-sm text-gray-400">Đang tải...</div>;

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <div className="flex flex-col gap-9 md:flex-row">
        <div className="aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-2xl bg-black shadow-xl">
          <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover object-top" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold md:text-4xl">{movie.title}</h1>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-gray-300">
            <Star className="fill-[#F84464] text-[#F84464]" size={15} />
            <span>{movie.rating} IMDb Rating</span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-gray-300 md:text-sm">{movie.description}</p>
          <p className="mt-4 text-xs text-gray-400">
            {movie.duration} • {movie.genre?.join(' | ')} • {movie.releaseDate}
          </p>
          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpenTrailer(true)}
              className="flex items-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-xs font-medium transition hover:bg-white/20"
            >
              <Play size={14} /> Xem Trailer
            </button>
            <button
              type="button"
              onClick={handleBookNow}
              className="rounded-lg bg-[#F84464] px-7 py-2.5 text-xs font-semibold transition hover:bg-[#e03554]"
            >
              Mua vé
            </button>
            <button
              type="button"
              onClick={toggleFavorite}
              title={liked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
              className={`rounded-full p-2.5 transition ${
                liked ? 'bg-[#F84464]/20 text-[#F84464]' : 'bg-white/10 text-gray-300 hover:text-[#F84464]'
              }`}
            >
              <Heart size={16} className={liked ? 'fill-[#F84464]' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* Diễn viên */}
      <div className="mt-14">
        <h3 className="mb-6 text-sm font-semibold">Diễn viên</h3>
        <div className="flex flex-wrap gap-7">
          {movie.cast?.map((c, i) => (
            <div key={i} className="w-20 text-center">
              <img src={c.imageUrl} alt={c.name} className="mx-auto h-16 w-16 rounded-full object-cover" />
              <p className="mt-2.5 truncate text-xs font-medium">{c.name}</p>
              <p className="truncate text-[10px] text-gray-400">{c.character}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chọn ngày */}
      <DatePicker
        availableDates={availableDates}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        onBookNow={handleBookNow}
      />

      {/* Bạn có thể thích */}
      <div className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Bạn có thể thích</h3>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-white"
          >
            Xem thêm <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedMovies.map((m) => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </div>
      </div>

      <TrailerModal isOpen={openTrailer} movie={movie} onClose={() => setOpenTrailer(false)} />
      <NotificationModal
        isOpen={notice.open}
        title={notice.title}
        message={notice.message}
        onClose={() => setNotice({ ...notice, open: false })}
      />
    </div>
  );
}