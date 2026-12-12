'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Clock, ArrowRight } from 'lucide-react';
import { io } from 'socket.io-client';
import { getShowById } from '@/services/showService';
import { createBooking } from '@/services/bookingService';
import { useAuth } from '@/context/AuthContext';
import { formatVND } from '@/utils/formatCurrency';
import SeatMap from '@/components/booking/SeatMap';
import NotificationModal from '@/components/common/NotificationModal';

export default function SeatSelectionPage() {
  const { showId } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [show, setShow] = useState(null);
  const [sameDayShows, setSameDayShows] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState({ open: false, title: '', message: '', type: 'info', redirect: '' });

  const loadShowData = async () => {
    const res = await getShowById(showId);
    if (res.success) {
      setShow(res.show);
      setSameDayShows(res.sameDayShows || []);
      setSelectedSeats([]);
    }
  };

  useEffect(() => {
    if (!showId) return;
    loadShowData();

    // Kết nối Socket.io lắng nghe sự kiện seat_updated theo showId
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';
    const socket = io(socketUrl, { autoConnect: true, reconnectionAttempts: 2 });

    socket.emit('join_show', showId);
    socket.on('seat_updated', (updatedOccupiedSeats) => {
      setShow((prev) => (prev ? { ...prev, occupiedSeats: updatedOccupiedSeats } : prev));
      setSelectedSeats((prev) => prev.filter((seat) => !updatedOccupiedSeats.includes(seat)));
    });

    return () => {
      socket.disconnect();
    };
  }, [showId]);

  const handleToggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleCheckout = async () => {
    if (!user) {
      setNotice({
        open: true,
        title: 'Yêu cầu đăng nhập',
        message: 'Vui lòng bấm nút "Log in" ở góc trên bên phải để đăng nhập trước khi đặt vé.',
        type: 'info',
        redirect: '',
      });
      return;
    }

    if (selectedSeats.length === 0) {
      setNotice({
        open: true,
        title: 'Chưa chọn ghế',
        message: 'Vui lòng chọn ít nhất 1 ghế trên sơ đồ trước khi thanh toán.',
        type: 'info',
        redirect: '',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await createBooking({ showId, seats: selectedSeats });
      if (res.success) {
        setNotice({
          open: true,
          title: 'Đặt vé thành công!',
          message: `Bạn đã đặt thành công ghế ${selectedSeats.join(', ')} cho phim ${show.movie?.title}.`,
          type: 'success',
          redirect: '/my-bookings',
        });
      }
    } catch (err) {
      await loadShowData();
      setNotice({
        open: true,
        title: 'Không thể giữ ghế',
        message: err?.response?.data?.message || 'Ghế vừa có người đặt trước. Sơ đồ đã được cập nhật!',
        type: 'info',
        redirect: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!show) return <div className="p-16 text-center text-sm text-gray-400">Đang tải sơ đồ phòng chiếu...</div>;

  const estimatedTotal = (show.price || 0) * selectedSeats.length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">{show.movie?.title}</h1>
        <p className="mt-1 text-xs text-gray-400">
          Ngày chiếu: {show.showDate} • Giá vé: {formatVND(show.price)} / ghế
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full shrink-0 rounded-2xl border border-[#F84464]/30 bg-[#F84464]/10 p-6 lg:w-60">
          <h3 className="mb-4 text-sm font-semibold text-white">Khung giờ chiếu</h3>
          <div className="flex flex-wrap gap-2.5 lg:flex-col">
            {sameDayShows.map((s) => (
              <button
                key={s._id}
                onClick={() => router.push(`/booking/${s._id}`)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition ${
                  s._id === showId
                    ? 'bg-[#F84464] text-white'
                    : 'bg-[#121212] text-gray-300 hover:bg-white/10'
                }`}
              >
                <Clock size={14} />
                <span>{s.showTime}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 rounded-2xl border border-white/10 bg-[#121212] p-6">
          <h2 className="mb-4 text-center text-base font-semibold">Select your seat</h2>
          <SeatMap
            occupiedSeats={show.occupiedSeats || []}
            selectedSeats={selectedSeats}
            onToggleSeat={handleToggleSeat}
          />

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <div className="text-xs text-gray-300">
              <p>
                Ghế đã chọn:{' '}
                <span className="font-semibold text-white">
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Chưa chọn'}
                </span>
              </p>
              <p className="mt-1">
                Tạm tính: <span className="text-sm font-bold text-[#F84464]">{formatVND(estimatedTotal)}</span>
              </p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#F84464] px-8 py-3 text-xs font-semibold text-white transition hover:bg-[#e03554] disabled:opacity-50"
            >
              {submitting ? 'Đang xử lý...' : 'Xác nhận đặt vé'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <NotificationModal
        isOpen={notice.open}
        title={notice.title}
        message={notice.message}
        type={notice.type}
        onClose={() => {
          const target = notice.redirect;
          setNotice({ ...notice, open: false });
          if (target) router.push(target);
        }}
      />
    </div>
  );
}