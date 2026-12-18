import express from 'express';
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Show from '../models/Show.js';
import Booking from '../models/Booking.js';
import { verifyToken, isAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(verifyToken, isAdmin);

router.get('/dashboard', async (req, res) => {
  try {
    const [confirmedBookings, activeMovies, totalUsers] = await Promise.all([
      Booking.find({ status: 'confirmed' }),
      Movie.find().sort({ createdAt: -1 }),
      User.countDocuments({ role: 'user' }),
    ]);

    const totalBookings = confirmedBookings.length;
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + b.totalAmount, 0);

    res.json({
      success: true,
      stats: {
        totalBookings,
        totalRevenue,
        activeMovies: activeMovies.length,
        totalUsers,
      },
      activeMovies,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/movies', async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, movie });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phim' });
    }
    res.json({ success: true, movie });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy phim' });
    }
    res.json({ success: true, message: 'Đã xóa phim thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/shows', async (req, res) => {
  try {
    const shows = await Show.find().populate('movie').sort({ showDate: -1, showTime: 1 });
    res.json({ success: true, shows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/shows', async (req, res) => {
  try {
    const { movieId, showDate, showTime, price } = req.body;
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Phim không tồn tại' });
    }

    const show = await Show.create({
      movie: movieId,
      showDate,
      showTime,
      price,
      occupiedSeats: [],
    });

    const populatedShow = await Show.findById(show._id).populate('movie');
    res.status(201).json({ success: true, show: populatedShow });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/shows/:id', async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (!show) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy suất chiếu' });
    }
    res.json({ success: true, message: 'Đã xóa suất chiếu thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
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

export default router;