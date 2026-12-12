'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, X, Check } from 'lucide-react';
import { addShowSchema } from '@/utils/validationSchemas';
import { getMovies } from '@/services/movieService';
import { createShow, createMovie } from '@/services/adminService';
import { addMovieServerAction } from '@/actions/movieActions';
import NotificationModal from '@/components/common/NotificationModal';

const TIME_SLOTS = ['09:30 AM', '12:30 PM', '03:30 PM', '06:30 PM', '09:30 PM'];

export default function AddShowPage() {
  const [movies, setMovies] = useState([]);
  const [openMovieModal, setOpenMovieModal] = useState(false);
  const [notice, setNotice] = useState({ open: false, title: '', message: '', type: 'info' });
  const [serverState, formAction] = useFormState(addMovieServerAction, {
    success: false,
    message: '',
    movieData: null,
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(addShowSchema),
    defaultValues: {
      movieId: '',
      price: 90000,
      showDate: '2026-12-15',
      showTime: '06:30 PM',
    },
  });

  const selectedMovieId = watch('movieId');
  const selectedTime = watch('showTime');

  const loadMovies = async () => {
    const res = await getMovies();
    if (res.success) {
      setMovies(res.movies);
      if (res.movies.length > 0 && !selectedMovieId) {
        setValue('movieId', res.movies[0]._id);
      }
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  useEffect(() => {
    if (serverState?.success && serverState?.movieData) {
      createMovie(serverState.movieData).then((res) => {
        if (res.success) {
          loadMovies();
          setValue('movieId', res.movie._id);
          setOpenMovieModal(false);
          setNotice({
            open: true,
            title: 'Thêm phim thành công',
            message: serverState.message,
            type: 'success',
          });
        }
      });
    }
  }, [serverState]);

  const onSubmitShow = async (data) => {
    try {
      const res = await createShow(data);
      if (res.success) {
        setNotice({
          open: true,
          title: 'Tạo suất chiếu thành công',
          message: `Đã mở suất chiếu ngày ${data.showDate} lúc ${data.showTime}.`,
          type: 'success',
        });
        reset({
          movieId: data.movieId,
          price: 90000,
          showDate: data.showDate,
          showTime: '06:30 PM',
        });
      }
    } catch (err) {
      setNotice({
        open: true,
        title: 'Lỗi tạo suất chiếu',
        message: err?.response?.data?.message || 'Không thể tạo suất chiếu.',
        type: 'info',
      });
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold">
          Add <span className="text-[#F84464]">Shows</span>
        </h1>
        <button
          type="button"
          onClick={() => setOpenMovieModal(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F84464]/50 bg-[#F84464]/15 px-4 py-2 text-xs font-semibold text-[#F84464] transition hover:bg-[#F84464] hover:text-white"
        >
          <Plus size={15} /> Add Movie
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmitShow)} className="space-y-7">
        <div>
          <label className="mb-3 block text-xs font-semibold text-gray-300">Now Playing Movies</label>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {movies.map((m) => {
              const active = selectedMovieId === m._id;
              return (
                <div
                  key={m._id}
                  onClick={() => setValue('movieId', m._id, { shouldValidate: true })}
                  className={`relative w-32 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    active ? 'border-[#F84464] scale-[1.02]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={m.posterUrl} alt={m.title} className="aspect-[2/3] w-full object-cover" />
                  {active && (
                    <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded bg-[#F84464] text-white">
                      <Check size={13} />
                    </span>
                  )}
                  <p className="truncate bg-[#121212] p-2 text-[11px] font-medium">{m.title}</p>
                </div>
              );
            })}
          </div>
          {errors.movieId && <p className="mt-1 text-xs text-red-400">{errors.movieId.message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Show Price (VNĐ)</label>
            <input
              type="number"
              {...register('price')}
              placeholder="90000"
              className="w-full rounded-lg border border-white/15 bg-[#121212] px-4 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
            />
            {errors.price && <p className="mt-1 text-xs text-red-400">{errors.price.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">
              Select Date (YYYY-MM-DD)
            </label>
            <input
              type="date"
              {...register('showDate')}
              className="w-full rounded-lg border border-white/15 bg-[#121212] px-4 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
            />
            {errors.showDate && <p className="mt-1 text-xs text-red-400">{errors.showDate.message}</p>}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-300">Select Time</label>
          <div className="flex flex-wrap gap-3">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setValue('showTime', slot, { shouldValidate: true })}
                className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
                  selectedTime === slot
                    ? 'border-[#F84464] bg-[#F84464] text-white'
                    : 'border-white/15 bg-[#121212] text-gray-300 hover:border-[#F84464]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {errors.showTime && <p className="mt-1 text-xs text-red-400">{errors.showTime.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-[#F84464] px-8 py-3 text-xs font-semibold text-white transition hover:bg-[#e03554] disabled:opacity-50"
        >
          {isSubmitting ? 'Đang lưu...' : 'Add Show'}
        </button>
      </form>

      {openMovieModal && (
        <div
          onClick={() => setOpenMovieModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121212] p-7 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold">Thêm phim mới (Server Action)</h2>
              <button onClick={() => setOpenMovieModal(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {serverState?.message && !serverState?.success && (
              <p className="mb-3 rounded-lg bg-red-500/15 p-2.5 text-xs text-red-400">
                {serverState.message}
              </p>
            )}

            <form action={formAction} className="space-y-3.5 text-xs">
              <input
                name="title"
                required
                placeholder="Tên phim (VD: Spider-Man: Brand New Day)"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
              />
              <textarea
                name="description"
                required
                rows={3}
                placeholder="Mô tả nội dung phim..."
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  name="genre"
                  required
                  placeholder="Thể loại (Hành động, Phiêu lưu)"
                  className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
                />
                <input
                  name="duration"
                  defaultValue="2h 10m"
                  placeholder="Thời lượng (2h 10m)"
                  className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
                />
              </div>
              <input
                name="posterUrl"
                required
                placeholder="Link ảnh Poster (https://...)"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
              />
              <input
                name="bannerUrl"
                placeholder="Link ảnh Banner ngang (tùy chọn)"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
              />
              <input
                name="trailerUrl"
                placeholder="Link YouTube Trailer (https://www.youtube.com/watch?v=...)"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-white outline-none focus:border-[#F84464]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#F84464] py-2.5 font-semibold text-white transition hover:bg-[#e03554]"
              >
                Lưu phim mới
              </button>
            </form>
          </div>
        </div>
      )}

      <NotificationModal
        isOpen={notice.open}
        title={notice.title}
        message={notice.message}
        type={notice.type}
        onClose={() => setNotice({ ...notice, open: false })}
      />
    </div>
  );
}