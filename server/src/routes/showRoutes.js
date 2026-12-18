import express from 'express';
import Show from '../models/Show.js';

const router = express.Router();

router.get('/single/:showId', async (req, res) => {
  try {
    const show = await Show.findById(req.params.showId).populate('movie');
    if (!show) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy suất chiếu' });
    }

    const sameDayShows = await Show.find({
      movie: show.movie._id,
      showDate: show.showDate,
    }).sort({ showTime: 1 });

    res.json({ success: true, show, sameDayShows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:movieId', async (req, res) => {
  try {
    const filter = { movie: req.params.movieId };
    if (req.query.date) {
      filter.showDate = req.query.date;
    }

    const shows = await Show.find(filter).sort({ showDate: 1, showTime: 1 });
    res.json({ success: true, shows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;