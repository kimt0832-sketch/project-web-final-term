import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import User from './models/User.js';
import Movie from './models/Movie.js';
import Show from './models/Show.js';
import Booking from './models/Booking.js';

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await Promise.all([
      User.deleteMany(),
      Movie.deleteMany(),
      Show.deleteMany(),
      Booking.deleteMany()
    ]);

    const hashedPassword = await bcrypt.hash('123456', 10);

    const [adminUser, normalUser] = await User.create([
      { name: 'Admin QuickShow', email: 'admin@quickshow.com', password: hashedPassword, role: 'admin' },
      { name: 'Nguyen Van A', email: 'user@quickshow.com', password: hashedPassword, role: 'user' }
    ]);

    const movies = await Movie.create([
      {
        title: 'Guardians of the Galaxy Vol. 3',
        description: 'Still reeling from the loss of Gamora, Peter Quill rallies his team around him to defend the universe and protect one of their own.',
        genre: ['Action', 'Adventure', 'Sci-Fi'],
        duration: '2h 30m',
        releaseDate: '2025-05-15',
        rating: 8.4,
        posterUrl: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
        bannerUrl: 'https://image.tmdb.org/t/p/original/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=u3V5KDHRQvk',
        cast: [
          { name: 'Chris Pratt', character: 'Peter Quill', imageUrl: 'https://image.tmdb.org/t/p/w200/83o3koL82jt30EJ0rz4Bnzrt2dd.jpg' },
          { name: 'Zoe Saldana', character: 'Gamora', imageUrl: 'https://image.tmdb.org/t/p/w200/iOVbUH20il632nj2v01NCtYYeSg.jpg' }
        ]
      },
      {
        title: 'Dune: Part Two',
        description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
        genre: ['Sci-Fi', 'Adventure'],
        duration: '2h 46m',
        releaseDate: '2025-05-18',
        rating: 8.8,
        posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
        bannerUrl: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
        cast: [
          { name: 'Timothée Chalamet', character: 'Paul Atreides', imageUrl: 'https://image.tmdb.org/t/p/w200/BE2sdjpgsa2rNTFa66f7upkaOP.jpg' },
          { name: 'Zendaya', character: 'Chani', imageUrl: 'https://image.tmdb.org/t/p/w200/3WdOloHpjtjL96uVOhFRRCcYSwq.jpg' }
        ]
      },
      {
        title: 'Oppenheimer',
        description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        genre: ['Drama', 'History'],
        duration: '3h 00m',
        releaseDate: '2025-05-20',
        rating: 8.6,
        posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
        bannerUrl: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
        cast: [
          { name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', imageUrl: 'https://image.tmdb.org/t/p/w200/llkbyWKwpfowZ6C8peBjIV9jj99.jpg' }
        ]
      },
      {
        title: 'Spider-Man: Across the Spider-Verse',
        description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
        genre: ['Animation', 'Action', 'Adventure'],
        duration: '2h 20m',
        releaseDate: '2025-05-22',
        rating: 8.7,
        posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
        bannerUrl: 'https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=cqGjhVJWtEg',
        cast: [
          { name: 'Shameik Moore', character: 'Miles Morales', imageUrl: 'https://image.tmdb.org/t/p/w200/uJNaSTsfBOvtFWsPP23zNthknsB.jpg' }
        ]
      }
    ]);

    const shows = await Show.create([
      { movie: movies[0]._id, showDate: '2025-05-15', showTime: '06:30 PM', price: 75000, occupiedSeats: ['C8', 'C9'] },
      { movie: movies[0]._id, showDate: '2025-05-15', showTime: '09:30 PM', price: 95000, occupiedSeats: ['D5'] },
      { movie: movies[0]._id, showDate: '2025-05-16', showTime: '07:00 PM', price: 75000, occupiedSeats: [] },
      { movie: movies[1]._id, showDate: '2025-05-18', showTime: '06:00 PM', price: 95000, occupiedSeats: ['B10', 'B11'] },
      { movie: movies[2]._id, showDate: '2025-05-20', showTime: '08:00 PM', price: 75000, occupiedSeats: [] },
      { movie: movies[3]._id, showDate: '2025-05-22', showTime: '05:30 PM', price: 75000, occupiedSeats: [] }
    ]);

    await Booking.create({
      user: normalUser._id,
      show: shows[0]._id,
      seats: ['C8', 'C9'],
      totalAmount: 150000,
      status: 'confirmed'
    });

    console.log('Seed data thành công!');
    console.log('Tài khoản Admin: admin@quickshow.com / 123456');
    console.log('Tài khoản User:  user@quickshow.com / 123456');
    process.exit();
  } catch (error) {
    console.error('Lỗi seed data:', error);
    process.exit(1);
  }
};

seedData();