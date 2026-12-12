import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#09090B] px-8 py-12 text-xs text-gray-400 md:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-extrabold text-white">
            <span className="text-[#F84464]">Quick</span>Show
          </h3>
          <p className="mt-3 leading-relaxed">
            Hệ thống đặt vé xem phim trực tuyến nhanh chóng, chọn ghế theo thời gian thực và trải nghiệm điện ảnh chuẩn quốc tế.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Liên kết nhanh</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Trang chủ</Link></li>
            <li><Link href="/#now-showing" className="hover:text-white">Phim đang chiếu</Link></li>
            <li><Link href="/theatres" className="hover:text-white">Hệ thống rạp</Link></li>
            <li><Link href="/my-bookings" className="hover:text-white">Vé của tôi</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Liên hệ hỗ trợ</h4>
          <p>Hotline: 1900 6017</p>
          <p className="mt-1">Email: support@quickshow.vn</p>
          <p className="mt-1">Địa chỉ: Quận 1, TP. Hồ Chí Minh</p>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-[11px] text-gray-500">
        © 2026 QuickShow Cinema. Đồ án Lập trình Web (INT1334).
      </div>
    </footer>
  );
}