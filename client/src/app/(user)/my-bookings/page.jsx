'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ticket, Calendar, Clock, XCircle } from 'lucide-react';
import { getMyBookings, cancelBooking } from '@/services/bookingService';
import { useAuth } from '@/context/AuthContext';
import { formatVND } from '@/utils/formatCurrency';
import NotificationModal from '@/components/common/NotificationModal';

export default function MyBookingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [notice, setNotice] = useState({ open: false, title: '', message: '', type: 'info' });

  const fetchBookings = async () => {
    const res = await getMyBookings();
    if (res.success) setBookings(res.bookings);
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
      return;
    }
    if (user) fetchBookings();
  }, [user, loading, router]);

  const handleCancelTicket = async (bookingId) => {
    try {
      const res = await cancelBooking(bookingId);
      if (res.success) {
        await fetchBookings();
        setNotice({
          open: true,
          title: 'Hủy vé thành công',
          message: 'Vé đã được hủy và ghế ngồi đã được trả lại hệ thống.',
          type: 'success',
        });
      }
    } catch (err) {
      setNotice({
        open: true,
        title: 'Lỗi hủy vé',
        message: err?.response?.data?.message || 'Không thể hủy vé lúc này.',
        type: 'info',
      });
    }
  };

  if (loading) return <div className="p-16 text-center text-sm text-gray-400">Đang tải...</div>;

  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <h1 className="mb-8 flex items-center gap-2.5 text-xl font-bold">
        <Ticket className="text-[#F84464]" /> Vé của tôi
      </h1>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-12 text-center text-xs text-gray-400">
          Bạn chưa có lịch sử đặt vé nào.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const movie = b.show?.movie || {};
            const isCancelled = b.status === 'cancelled';

            return (
              <div
                key={b._id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#121212] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-24 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-white">{movie.title}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                          isCancelled
                            ? 'bg-red-500/15 text-red-400'
                            : 'bg-emerald-500/15 text-emerald-400'
                        }`}
                      >
                        {isCancelled ? 'Đã hủy' : 'Đã xác nhận'}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} /> {b.show?.showDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={13} /> {b.show?.showTime}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-gray-300">
                      Ghế: <span className="font-semibold text-white">{b.seats?.join(', ')}</span> ({b.seats?.length} vé)
                    </p>
                  </div>
                </div>

                <div className="flex flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="text-base font-bold text-[#F84464]">{formatVND(b.totalAmount)}</p>
                  {!isCancelled && (
                    <button
                      onClick={() => handleCancelTicket(b._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-[11px] font-medium text-red-400 transition hover:bg-red-500/20"
                    >
                      <XCircle size={13} /> Hủy vé
                    </button>
                  )}
                </div>
              </div>
            );
          })}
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