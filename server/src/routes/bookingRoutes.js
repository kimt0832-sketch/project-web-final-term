import express from 'express';
import mongoose from 'mongoose';
import Show from '../models/Show.js';
import Booking from '../models/Booking.js';
import { verifyToken } from '../middlewares/authMiddleware.js';
import { sendBookingConfirmationEmail } from '../config/mailer.js';

const router = express.Router();

const isValidSeatCode = (seat) => /^[A-G](?:[1-9]|1[0-8])$/.test(seat);

router.post('/', verifyToken, async (req, res) => {
  const { showId, seats } = req.body;

  if (!showId || !Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ success: false, message: 'Vui lòng chọn ít nhất 1 ghế' });
  }

  const normalizedSeats = seats.map((s) => String(s).trim().toUpperCase());

  if (new Set(normalizedSeats).size !== normalizedSeats.length) {
    return res.status(400).json({ success: false, message: 'Danh sách ghế chứa ghế bị trùng lặp' });
  }

  if (!normalizedSeats.every(isValidSeatCode)) {
    return res.status(400).json({ success: false, message: 'Mã ghế không hợp lệ (A1 - G18)' });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const updatedShow = await Show.findOneAndUpdate(
      {
        _id: showId,
        occupiedSeats: { $nin: normalizedSeats },
      },
      {
        $push: { occupiedSeats: { $each: normalizedSeats } },
      },
      { new: true, session }
    );

    if (!updatedShow) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({
        success: false,
        message: 'Một hoặc nhiều ghế bạn chọn vừa có người khác đặt trước. Vui lòng chọn ghế khác!',
      });
    }

    const totalAmount = updatedShow.price * normalizedSeats.length;

    const [createdBooking] = await Booking.create(
      [
        {
          user: req.user._id,
          show: showId,
          seats: normalizedSeats,
          totalAmount,
          status: 'confirmed',
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    const populatedBooking = await Booking.findById(createdBooking._id).populate({
      path: 'show',
      populate: { path: 'movie' },
    });

    const io = req.app.get('io');
    if (io) {
      io.to(String(showId)).emit('seat_updated', updatedShow.occupiedSeats);
    }

    sendBookingConfirmationEmail({
      to: req.user.email,
      userName: req.user.name,
      booking: populatedBooking,
    }).catch((err) => console.error('Lỗi gửi email xác nhận:', err.message));

    return res.status(201).json({
      success: true,
      booking: populatedBooking,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/my-bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: 'show',
        populate: { path: 'movie' },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.patch('/:id/cancel', verifyToken, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const booking = await Booking.findById(req.params.id).session(session);
    if (!booking) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ success: false, message: 'Không tìm thấy đơn đặt vé' });
    }

    if (String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') {
      await session.abortTransaction();
      session.endSession();
      return res.status(403).json({ success: false, message: 'Bạn không có quyền hủy vé này' });
    }

    if (booking.status === 'cancelled') {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ success: false, message: 'Vé này đã được hủy trước đó' });
    }

    booking.status = 'cancelled';
    await booking.save({ session });

    const updatedShow = await Show.findByIdAndUpdate(
      booking.show,
      { $pull: { occupiedSeats: { $in: booking.seats } } },
      { new: true, session }
    );

    await session.commitTransaction();
    session.endSession();

    const io = req.app.get('io');
    if (io && updatedShow) {
      io.to(String(booking.show)).emit('seat_updated', updatedShow.occupiedSeats);
    }

    res.json({ success: true, message: 'Đã hủy vé và giải phóng ghế thành công' });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;