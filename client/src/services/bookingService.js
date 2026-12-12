import api from './api';
import {
  getStoredShows,
  saveStoredShows,
  getStoredMovies,
  getStoredBookings,
  saveStoredBookings,
  getStoredUsers,
} from '@/utils/storageHelper';

// POST /api/bookings (Chỉ gửi { showId, seats })
export const createBooking = async ({ showId, seats }) => {
  if (!seats || seats.length === 0) {
    throw { response: { data: { success: false, message: 'Vui lòng chọn ít nhất 1 ghế' } } };
  }

  if (new Set(seats).size !== seats.length) {
    throw { response: { data: { success: false, message: 'Danh sách ghế bị trùng lặp' } } };
  }

  const allShows = getStoredShows();
  const showIndex = allShows.findIndex((s) => s._id === showId);
  if (showIndex === -1) {
    throw { response: { data: { success: false, message: 'Suất chiếu không tồn tại' } } };
  }

  const targetShow = allShows[showIndex];
  const hasConflict = seats.some((seat) => targetShow.occupiedSeats?.includes(seat));
  if (hasConflict) {
    throw {
      response: {
        data: { success: false, message: 'Một hoặc nhiều ghế vừa có người đặt. Vui lòng chọn ghế khác!' },
      },
    };
  }

  const updatedOccupied = [...(targetShow.occupiedSeats || []), ...seats];
  allShows[showIndex] = { ...targetShow, occupiedSeats: updatedOccupied };
  saveStoredShows(allShows);

  const currentUser = JSON.parse(localStorage.getItem('user') || 'null') || getStoredUsers()[0];
  const allMovies = getStoredMovies();
  const movieId = typeof targetShow.movie === 'object' ? targetShow.movie._id : targetShow.movie;
  const movieObj = allMovies.find((m) => m._id === movieId) || targetShow.movie;

  const newBooking = {
    _id: `b_${Date.now()}`,
    user: currentUser,
    show: { ...allShows[showIndex], movie: movieObj },
    seats,
    totalAmount: targetShow.price * seats.length,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  const bookings = getStoredBookings();
  saveStoredBookings([newBooking, ...bookings]);

  return { success: true, booking: newBooking };
};

// GET /api/bookings/my-bookings
export const getMyBookings = async () => {
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  if (!currentUser) return { success: true, bookings: [] };

  const bookings = getStoredBookings().filter((b) => {
    const uId = typeof b.user === 'object' ? b.user._id : b.user;
    return uId === currentUser._id;
  });

  return { success: true, bookings };
};

// PATCH /api/bookings/:id/cancel (Hủy vé & nhả lại ghế trong Show)
export const cancelBooking = async (bookingId) => {
  const bookings = getStoredBookings();
  const idx = bookings.findIndex((b) => b._id === bookingId);
  if (idx === -1) {
    throw { response: { data: { success: false, message: 'Không tìm thấy đơn đặt vé' } } };
  }

  const targetBooking = bookings[idx];
  if (targetBooking.status === 'cancelled') {
    return { success: true, message: 'Vé đã được hủy trước đó' };
  }

  const showId = typeof targetBooking.show === 'object' ? targetBooking.show._id : targetBooking.show;
  const allShows = getStoredShows();
  const showIdx = allShows.findIndex((s) => s._id === showId);
  if (showIdx !== -1) {
    allShows[showIdx].occupiedSeats = (allShows[showIdx].occupiedSeats || []).filter(
      (seat) => !targetBooking.seats.includes(seat)
    );
    saveStoredShows(allShows);
  }

  bookings[idx] = { ...targetBooking, status: 'cancelled' };
  saveStoredBookings(bookings);

  return { success: true, message: 'Đã hủy vé' };
};