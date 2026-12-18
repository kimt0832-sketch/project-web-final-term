import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { app } from '../src/app.js';
import User from '../src/models/User.js';
import Movie from '../src/models/Movie.js';
import Show from '../src/models/Show.js';
import Booking from '../src/models/Booking.js';

dotenv.config();

let userToken = '';
let adminToken = '';
let testShowId = '';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Dọn dữ liệu test cũ (nếu có)
  await Promise.all([
    User.deleteMany({ email: { $in: ['vitest.user@test.com', 'vitest.admin@test.com'] } }),
    Movie.deleteMany({ title: 'Test Movie Vitest' }),
  ]);

  // Tạo tài khoản User test
  const userRes = await request(app).post('/api/auth/register').send({
    name: 'Vitest User',
    email: 'vitest.user@test.com',
    password: 'password123',
  });
  userToken = userRes.body.accessToken;

  // Tạo tài khoản Admin test
  const adminRes = await request(app).post('/api/auth/register').send({
    name: 'Vitest Admin',
    email: 'vitest.admin@test.com',
    password: 'password123',
  });
  await User.findByIdAndUpdate(adminRes.body.user._id, { role: 'admin' });
  const adminLogin = await request(app).post('/api/auth/login').send({
    email: 'vitest.admin@test.com',
    password: 'password123',
  });
  adminToken = adminLogin.body.accessToken;

  // Tạo Phim và Suất chiếu test
  const movie = await Movie.create({
    title: 'Test Movie Vitest',
    description: 'Phim phục vụ kiểm thử tự động',
    genre: ['Action'],
    duration: '120m',
    releaseDate: '2026-12-20',
    posterUrl: 'https://example.com/poster.jpg',
    bannerUrl: 'https://example.com/banner.jpg',
  });

  const show = await Show.create({
    movie: movie._id,
    showDate: '2026-12-25',
    showTime: '08:00 PM',
    price: 75000,
    occupiedSeats: [],
  });
  testShowId = show._id.toString();
});

afterAll(async () => {
  await Booking.deleteMany({ show: testShowId });
  await Show.findByIdAndDelete(testShowId);
  await Movie.deleteMany({ title: 'Test Movie Vitest' });
  await User.deleteMany({ email: { $in: ['vitest.user@test.com', 'vitest.admin@test.com'] } });
  await mongoose.connection.close();
});

describe('Kiểm thử API Backend QuickShow (Vitest + Supertest)', () => {
  it('TC01 - GET /api/health trả về 200 và success: true', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('TC02 - POST /api/auth/login thất bại (400) khi sai mật khẩu', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'vitest.user@test.com',
      password: 'wrongpassword',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('TC03 - POST /api/admin/movies từ chối (403) khi không phải Admin', async () => {
    const res = await request(app)
      .post('/api/admin/movies')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'Phim không hợp lệ' });
    expect(res.status).toBe(403);
  });

  it('TC04 - POST /api/bookings báo lỗi (400) khi mã ghế sai định dạng (ngoài A1-G18)', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        showId: testShowId,
        seats: ['Z99'],
      });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain('Mã ghế không hợp lệ');
  });

  it('TC05 - POST /api/bookings đặt vé thành công (201) và tính đúng tổng tiền', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        showId: testShowId,
        seats: ['A1', 'A2'],
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.booking.totalAmount).toBe(150000); // 2 ghế * 75.000đ
  });

  it('TC06 - POST /api/bookings chặn đặt trùng ghế (400 - chống Race Condition)', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        showId: testShowId,
        seats: ['A1'], // Ghế A1 đã được đặt ở TC05
      });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});