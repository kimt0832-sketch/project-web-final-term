import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
  title: 'QuickShow — Đặt vé xem phim trực tuyến',
  description: 'Hệ thống đặt vé xem phim trực tuyến nhanh chóng, chọn ghế theo thời gian thực.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-[#09090B] text-white antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}