import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    genre: [{ type: String, required: true }],
    duration: { type: String, required: true },
    releaseDate: { type: String, required: true },
    rating: { type: Number, default: 8.0 },
    posterUrl: { type: String, required: true },
    bannerUrl: { type: String, required: true },
    trailerUrl: { type: String, default: '' },
    cast: [
      {
        name: { type: String, required: true },
        character: { type: String, default: '' },
        imageUrl: { type: String, default: '' },
      },
    ],
  },
  { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;