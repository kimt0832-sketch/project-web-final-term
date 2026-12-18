import mongoose from 'mongoose';

const showSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    showDate: { type: String, required: true },
    showTime: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    occupiedSeats: [{ type: String }],
  },
  { timestamps: true }
);

const Show = mongoose.model('Show', showSchema);
export default Show;