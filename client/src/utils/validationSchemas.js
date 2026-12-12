import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Vui lòng nhập email').email('Email không đúng định dạng'),
  password: z.string().min(3, 'Mật khẩu tối thiểu 3 ký tự'),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, 'Họ tên tối thiểu 2 ký tự'),
    email: z.string().min(1, 'Vui lòng nhập email').email('Email không đúng định dạng'),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    confirmPassword: z.string().min(1, 'Vui lòng xác nhận mật khẩu'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  });

export const addShowSchema = z.object({
  movieId: z.string().min(1, 'Vui lòng chọn phim'),
  price: z.coerce.number().min(10000, 'Giá vé phải từ 10.000đ trở lên'),
  showDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày phải đúng định dạng YYYY-MM-DD'),
  showTime: z.string().min(1, 'Vui lòng chọn khung giờ chiếu'),
});