import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import User from './models/User.js';
import Movie from './models/Movie.js';
import Show from './models/Show.js';
import Booking from './models/Booking.js';

dotenv.config();

const ALL_ACTORS = [
  { name: "Chris Pratt", character: "Peter Quill", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ1Vl4cPlrdipnS5PjfYn8CbI0m18M8T_ftkeBLSFWVg&s=10" },
  { name: "Zoe Saldana", character: "Gamora", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/56/Zoe_Salda%C3%B1a_at_the_2024_Toronto_International_Film_Festival_2_%28cropped_2%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original" },
  { name: "Rosa Salazar", character: "Alita", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGKOsmj3It4TrRrmI3RnwrJpvd-b7N9N6llE4WlJNG_A&s" },
  { name: "Christoph Waltz", character: "Dr. Dyson Ido", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/55/Christoph_Waltz.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original" },
  { name: "Robert Downey Jr.", character: "Tony Stark", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhKrJUmc_V52swO6_LLg0IWD8_MJPGQwcz3BmUL9ndb8uaG_88MrJ51Pk&s=10" },
  { name: "Scarlett Johansson", character: "Natasha Romanoff", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcqEsY5jtlee5lkytVzWDCrBPAPCmBAuwOYRkx-_wbEYAYqhoypy1W9j7x&s=10" },
  { name: "Timothée Chalamet", character: "Paul Atreides", imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Timoth%C3%A9e_Chalamet_in_2018_%28cropped%29.jpg/250px-Timoth%C3%A9e_Chalamet_in_2018_%28cropped%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" },
  { name: "Zendaya", character: "Chani", imageUrl: "https://image.tmdb.org/t/p/w500/1qup8tSt95HLbcy2c2xrx4iJNxv.jpg" },
  { name: "Matthew McConaughey", character: "Cooper", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Matthew_McConaughey_at_the_2025_Toronto_Film_Festival_%283x4_cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original" },
  { name: "Anne Hathaway", character: "Dr. Brand", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/03/Anne_Hathaway_at_The_Apprentice_in_NYC_03_%28cropped2%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original" },
  { name: "Ryan Gosling", character: "Officer K", imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/GoslingBFI081223_%2822_of_30%29_%2853388157347%29_%28cropped%29.jpg/250px-GoslingBFI081223_%2822_of_30%29_%2853388157347%29_%28cropped%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" },
  { name: "Ana de Armas", character: "Joi", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNUl_YAdaF3gbaoZhaM1jG0xk2uVCRxagmVGKySOv9Dw&s" },
  { name: "Tom Cruise", character: "Ethan Hunt", imageUrl: "https://m.media-amazon.com/images/M/MV5BMmU1YWU1NmMtMjAyMi00MjFiLWFmZmUtOTc1ZjI5ODkxYmQyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { name: "Robert Pattinson", character: "Bruce Wayne", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS-HPpQCtL9p_pWXXATv7kYx8oGx52MNk3O5zhW6VasIqyz0xGG6nYor2W&s=10" },
  { name: "Cillian Murphy", character: "J. Robert Oppenheimer", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original" },
  { name: "Keanu Reeves", character: "John Wick", imageUrl: "https://m.media-amazon.com/images/M/MV5BNDEzOTdhNDUtY2EyMy00YTNmLWE5MjItZmRjMmQzYTRlMGRkXkEyXkFqcGc@._V1_.jpg" },
  { name: "Leonardo DiCaprio", character: "Dom Cobb", imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Leonardo_DiCaprio.jpeg/250px-Leonardo_DiCaprio.jpeg?utm_source=vi.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" }
];

const getCastForMovie = (startIndex) => {
  const result = [];
  for (let i = 0; i < 7; i++) {
    result.push(ALL_ACTORS[(startIndex + i) % ALL_ACTORS.length]);
  }
  return result;
};

const moviesData = [
  {
    title: "Guardians of the Galaxy",
    description: "Siêu phẩm phiêu lưu vũ trụ từ Vũ trụ Điện ảnh Marvel. Nhà thám hiểm liều lĩnh Peter Quill tự xưng là Star-Lord bất ngờ trở thành mục tiêu truy lùng gắt gao của các thợ săn tiền thưởng sau khi đánh cắp một quả cầu bí ẩn.",
    genre: ["Hành động", "Phiêu lưu", "Viễn tưởng"],
    duration: "2h 16m",
    releaseDate: "2025-05-15",
    rating: 4.5,
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5pOCcGv1vBPY2WIV9lj7gpbyTmksgAwiSBYgljlMXn0Zjt4fDHgHy5lg&s=10",
    bannerUrl: "https://i.pinimg.com/1200x/3e/e9/cd/3ee9cdc79c2df0e7b4236c50f6a9f9da.jpg",
    trailerUrl: "https://youtu.be/d96cjJhvlMA",
    cast: getCastForMovie(0)
  },
  {
    title: "Alita: Battle Angel",
    description: "Một nữ người máy bị bỏ rơi được hồi sinh nhưng hoàn toàn mất ký ức về quá khứ. Cô bắt đầu hành trình khám phá thân phận thật sự của mình giữa thành phố tương lai đầy rẫy hiểm nguy.",
    genre: ["Hành động", "Phiêu lưu", "Viễn tưởng"],
    duration: "2h 02m",
    releaseDate: "2025-05-15",
    rating: 4.3,
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP0t-7-XK39PnCI3tM_sgqubXNt0f0ISQI_OmU1RqyeB3cAJXXLDW77E4&s=10",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvKdSoFhMRbHvsM7mNE1Ppnwe25ke1WFzS6la3Bpb-gv_FIjkUX-wyWDw&s=10",
    trailerUrl: "https://youtu.be/w7pYhpJaJW8",
    cast: getCastForMovie(2)
  },
  {
    title: "Avengers: Endgame",
    description: "Sau sự kiện tàn khốc của Cuộc Chiến Vô Cực, vũ trụ rơi vào cảnh hoang tàn. Với sự trợ giúp của các đồng minh còn lại, nhóm Avengers tập hợp một lần nữa để đảo ngược hành động của Thanos.",
    genre: ["Hành động", "Viễn tưởng", "Tâm lý"],
    duration: "3h 01m",
    releaseDate: "2025-05-16",
    rating: 4.8,
    posterUrl: "https://upload.wikimedia.org/wikipedia/vi/2/2d/Avengers_Endgame_bia_teaser.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaN6UXcWF30QHDwcFaVNUDKpLkAICOJC7t-6TCjQCZgH81hF6Drt1hQo&s=10",
    trailerUrl: "https://youtu.be/TcMBFSGVi1c",
    cast: getCastForMovie(4)
  },
  {
    title: "Dune: Part Two",
    description: "Paul Atreides hợp lực cùng Chani và người Fremen trên hành trình báo thù những kẻ âm mưu hủy diệt gia tộc của anh, đối mặt với lựa chọn giữa tình yêu và vận mệnh vũ trụ.",
    genre: ["Viễn tưởng", "Phiêu lưu"],
    duration: "2h 46m",
    releaseDate: "2025-05-16",
    rating: 4.7,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg",
    bannerUrl: "https://static0.colliderimages.com/wordpress/wp-content/uploads/2024/02/dune_-part-two-poster-2024.jpg?w=1600&h=900&fit=crop",
    trailerUrl: "https://youtu.be/Way9Dexny3w",
    cast: getCastForMovie(6)
  },
  {
    title: "Interstellar",
    description: "Một nhóm các nhà thám hiểm du hành qua lỗ sâu đục trong không gian nhằm tìm kiếm hành tinh mới, đảm bảo sự sống còn cho nhân loại trước thảm họa diệt vong trên Trái Đất.",
    genre: ["Viễn tưởng", "Tâm lý"],
    duration: "2h 49m",
    releaseDate: "2025-05-17",
    rating: 4.9,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    bannerUrl: "https://i.pinimg.com/736x/0e/19/5d/0e195de7f3e26be3ada1312f3a1a94de.jpg",
    trailerUrl: "https://youtu.be/HYVxnPmb15E",
    cast: getCastForMovie(8)
  },
  {
    title: "Blade Runner 2049",
    description: "Phát hiện của sĩ quan K về một bí mật bị chôn vùi bấy lâu dẫn anh đến hành trình truy tìm cựu Blade Runner Rick Deckard, người đã mất tích suốt ba mươi năm.",
    genre: ["Viễn tưởng", "Giật gân"],
    duration: "2h 44m",
    releaseDate: "2025-05-17",
    rating: 4.6,
    posterUrl: "https://m.media-amazon.com/images/S/pv-target-images/382a2f5488ce5d239a435c8fe5c00586de6fcf817b288c0db1fcbf9fcc2c3865._UR2000,3000_CLs%7C2000,3000%7C/G/bundle/BottomRightCardGradient2x3.png,/G/01/digital/video/merch/subs/benefit-id/a-f/freewithads/logos/channels-logo-white.png%7C0,0,2000,3000+0,0,2000,3000+1670,2769,243,144_kv053498f62d21803ffcbf28da234cfe9f_.jpg",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYzKfg78eOmLkpbvW2e9bhbwyJDdf3-q4v4Gz30aXhOoKAohO8toeq6m5m&s=10",
    trailerUrl: "https://youtu.be/gCcx85zbxz4",
    cast: getCastForMovie(10)
  },
  {
    title: "Mission: Impossible - Dead Reckoning",
    description: "Đặc vụ Ethan Hunt cùng đội IMF phải chạy đua với thời gian để truy tìm một loại vũ khí trí tuệ nhân tạo nguy hiểm trước khi nó rơi vào tay kẻ xấu.",
    genre: ["Hành động", "Giật gân"],
    duration: "2h 43m",
    releaseDate: "2025-05-18",
    rating: 4.5,
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMIDGBd2-G7x-kFsnT8qL-oj4VLWMXxkE28-Kn9VlJg&s=10",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzKFer2T8JwnvkOHmQwv2zUyIJZ3HtCFEeNTG_dq_M5w&s",
    trailerUrl: "https://youtu.be/avz06PDqDbM",
    cast: getCastForMovie(12)
  },
  {
    title: "The Batman",
    description: "Khi một tên sát nhân hàng loạt nhắm vào các nhân vật chính trị cấp cao tại Gotham, Batman buộc phải dấn thân điều tra mạng lưới tham nhũng ngầm của thành phố.",
    genre: ["Hành động", "Tội phạm", "Tâm lý"],
    duration: "2h 56m",
    releaseDate: "2025-05-18",
    rating: 4.4,
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQktkSYNbULQq3N-78i-Pu0-3MP6h04uMEc_H0UJA5d6FZmmCuajd9ndSE&s=10",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuv5GCEU_UW02_NGle5H98xNxQ1JD9Sf-4ShdwBGhg1YSC0k5KNM-TuKc&s=10",
    trailerUrl: "https://www.youtube.com/watch?v=mqqft2x_Aa4",
    cast: getCastForMovie(13)
  },
  {
    title: "Spider-Man: Across the Spider-Verse",
    description: "Miles Morales du hành xuyên qua Đa vũ trụ, nơi cậu gặp gỡ biệt đội Người Nhện chịu trách nhiệm bảo vệ sự tồn vong của các thực tại song song.",
    genre: ["Hoạt hình", "Hành động", "Phiêu lưu"],
    duration: "2h 20m",
    releaseDate: "2025-05-19",
    rating: 4.8,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@._V1_.jpg",
    bannerUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRegJzIHZK4zhUy-x87InBlaQ6rn8yCLR3ClvvQsKAbHWYGo9Rh7RkMnOYO&s=10",
    trailerUrl: "https://www.youtube.com/watch?v=cqGjhVJWtEg",
    cast: getCastForMovie(1)
  },
  {
    title: "Oppenheimer",
    description: "Câu chuyện tiểu sử về nhà vật lý lý thuyết người Mỹ J. Robert Oppenheimer và vai trò của ông trong dự án chế tạo vũ khí hạt nhân đầu tiên trong Thế chiến II.",
    genre: ["Tiểu sử", "Tâm lý", "Lịch sử"],
    duration: "3h 00m",
    releaseDate: "2025-05-19",
    rating: 4.7,
    posterUrl: "https://upload.wikimedia.org/wikipedia/vi/2/21/Oppenheimer_%E2%80%93_Vietnam_poster.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original",
    bannerUrl: "https://pbs.twimg.com/media/FvnRS1tXwAMZTN-?format=jpg&name=large",
    trailerUrl: "https://www.youtube.com/watch?v=uYPbbksJxIg",
    cast: getCastForMovie(14)
  },
  {
    title: "John Wick: Chapter 4",
    description: "John Wick tìm ra con đường đánh bại hội đồng tối cao High Table. Nhưng trước khi giành được tự do, anh phải đối đầu với kẻ thù mới sở hữu thế lực toàn cầu.",
    genre: ["Hành động", "Tội phạm", "Giật gân"],
    duration: "2h 49m",
    releaseDate: "2025-05-20",
    rating: 4.6,
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy4C8Wus2NO-UlOK5pJjMgN7hRar56XaUXew3BGKtdveVT0_LX9YsAlEmZ&s=10",
    bannerUrl: "https://thethaovanhoa.mediacdn.vn/372676912336973824/2023/4/21/review-john-wick-chapter-4-elevates-the-badass-action-franchise-to-a-new-level-16818981311021697899144-1682046915103-1682046915201474191783.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=qEVUtrk8_B4",
    cast: getCastForMovie(15)
  },
  {
    title: "Inception",
    description: "Một siêu trộm chuyên đánh cắp bí mật thông qua công nghệ xâm nhập giấc mơ được giao nhiệm vụ ngược lại: cấy một ý tưởng vào tiềm thức của một CEO.",
    genre: ["Hành động", "Viễn tưởng", "Giật gân"],
    duration: "2h 28m",
    releaseDate: "2025-05-21",
    rating: 4.9,
    posterUrl: "https://upload.wikimedia.org/wikipedia/vi/1/18/Inception_OST.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original",
    bannerUrl: "https://touchcinema.com/storage/phim-ke-danh-cap-giac-mo/phim-ke-danh-cap-giac-mo.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    cast: getCastForMovie(16)
  }
];

const ALL_DATES_MAY = [
  "2025-05-14", "2025-05-15", "2025-05-16", "2025-05-17",
  "2025-05-18", "2025-05-19", "2025-05-20", "2025-05-21",
  "2025-05-22", "2025-05-23", "2025-05-24", "2025-05-25"
];

const RANDOM_TIME_POOLS = [
  ["09:00 AM", "11:30 AM", "02:15 PM", "05:00 PM", "07:45 PM", "10:30 PM"],
  ["10:15 AM", "01:30 PM", "04:45 PM", "08:00 PM"],
  ["08:45 AM", "11:15 AM", "02:00 PM", "04:30 PM", "07:15 PM"],
  ["09:30 AM", "01:00 PM", "06:30 PM"],
  ["10:00 AM", "12:45 PM", "03:30 PM", "06:15 PM", "09:00 PM", "11:15 PM"]
];

const SAMPLE_OCCUPIED = [
  ["C8", "D7", "D8", "D10"],
  ["A4", "A5", "B4", "B5"],
  ["E11", "E12", "F11"],
  ["C3", "C4", "G15", "G16"],
  ["D5", "D6", "E7", "E8"]
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Đã kết nối MongoDB Atlas');

    // Xóa dữ liệu cũ
    await Booking.deleteMany({});
    await Show.deleteMany({});
    await Movie.deleteMany({});
    await User.deleteMany({});

    // 1. Tạo tài khoản Admin (và 1 User thường để test)
    const hashedPassword = await bcrypt.hash('123456', 10);
    const createdUsers = await User.insertMany([
      {
        name: "Quản Trị Viên",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
        avatar: "https://plus.unsplash.com/premium_vector-1727952230168-809436181c0c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      },
      {
        name: "Người Dùng Test",
        email: "user@gmail.com",
        password: hashedPassword,
        role: "user",
        avatar: "https://plus.unsplash.com/premium_vector-1727952230168-809436181c0c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      }
    ]);
    const adminUser = createdUsers[0];

    // 2. Tạo 12 bộ phim
    const createdMovies = await Movie.insertMany(moviesData);
    console.log(`🎬 Đã nạp ${createdMovies.length} bộ phim`);

    // 3. Tạo toàn bộ suất chiếu (gắn ObjectId của Movie vừa tạo)
    const showsToInsert = createdMovies.flatMap((movie, mIdx) => {
      const movieDates = ALL_DATES_MAY.filter((_, dIdx) => (mIdx + dIdx) % 4 !== 3);
      return movieDates.flatMap((date, dIdx) => {
        const times = RANDOM_TIME_POOLS[(mIdx * 3 + dIdx) % RANDOM_TIME_POOLS.length];
        return times.map((time, tIdx) => ({
          movie: movie._id,
          showDate: date,
          showTime: time,
          price: tIdx >= 2 ? 95000 : 75000,
          occupiedSeats: [...SAMPLE_OCCUPIED[(mIdx + dIdx + tIdx) % SAMPLE_OCCUPIED.length]]
        }));
      });
    });

    const createdShows = await Show.insertMany(showsToInsert);
    console.log(`Đã nạp ${createdShows.length} suất chiếu`);

    // 4. Tạo 2 đơn đặt vé mẫu
    await Booking.insertMany([
      {
        user: adminUser._id,
        show: createdShows[2]._id,
        seats: ["B1", "B2"],
        totalAmount: 190000,
        status: "confirmed",
        createdAt: new Date("2025-05-10T10:00:00Z")
      },
      {
        user: adminUser._id,
        show: createdShows[15]._id,
        seats: ["D12", "D13"],
        totalAmount: 190000,
        status: "confirmed",
        createdAt: new Date("2025-05-11T14:30:00Z")
      }
    ]);

    console.log('Đã nạp 2 đơn đặt vé mẫu');
    console.log('Seed dữ liệu thành công!');
    process.exit(0);
  } catch (err) {
    console.error('Lỗi seed database:', err);
    process.exit(1);
  }
};

seedDatabase();
