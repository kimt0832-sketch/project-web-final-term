'use client';

import { MapPin, Film, Sparkles, Coffee } from 'lucide-react';
import { useRouter } from 'next/navigation';

const CINEMA_BRANCHES = [
  {
    name: 'QuickShow Quận 1 — Nguyễn Trãi',
    address: '271 Nguyễn Trãi, Phường Nguyễn Cư Trinh, Quận 1, TP. Hồ Chí Minh',
    screens: '8 Phòng chiếu tiêu chuẩn & IMAX',
  },
  {
    name: 'QuickShow Thủ Đức — Võ Văn Ngân',
    address: '216 Võ Văn Ngân, Phường Bình Thọ, TP. Thủ Đức, TP. Hồ Chí Minh',
    screens: '6 Phòng chiếu Dolby Atmos',
  },
  {
    name: 'QuickShow Hà Nội — Quốc Thanh',
    address: '135 Hai Bà Trưng, Quận Hoàn Kiếm, TP. Hà Nội',
    screens: '7 Phòng chiếu 2D / 3D hiện đại',
  },
  {
    name: 'QuickShow Đà Nẵng — Hải Châu',
    address: '46 Điện Biên Phủ, Quận Thanh Khê, TP. Đà Nẵng',
    screens: '5 Phòng chiếu ghế đôi Sweetbox',
  },
];

export default function TheatresPage() {
  const router = useRouter();

  return (
    <div>
      <section
        className="relative -mt-20 flex min-h-[72vh] items-center justify-center bg-cover bg-center px-6 py-24 text-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(9,9,11,0.78), rgba(24,14,32,0.88), #09090B), url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&q=80)`,
        }}
      >
        <div className="mx-auto max-w-3xl pt-10">
          <h1 className="text-3xl font-extrabold tracking-wide uppercase md:text-5xl">
            HỆ THỐNG CỤM RẠP TRÊN TOÀN QUỐC
          </h1>
          <div className="mt-7 space-y-4 text-xs leading-relaxed text-gray-200 md:text-sm">
            <p>
              <span className="font-semibold text-[#F84464]">QuickShow</span> là một trong những hệ thống rạp chiếu phim được yêu thích tại Việt Nam, mang đến trải nghiệm điện ảnh hiện đại với hệ thống âm thanh vòm sống động và màn hình sắc nét chuẩn quốc tế.
            </p>
            <p>
              Tích hợp đa dạng mô hình giải trí hấp dẫn bao gồm: Các Cụm Rạp Chiếu Phim hiện đại, Khu vui chơi giải trí, Khu ẩm thực bắp nước cao cấp cùng không gian chờ sang trọng dành cho mọi lứa tuổi.
            </p>
          </div>
          <button
            onClick={() => router.push('/')}
            className="mt-8 rounded-full bg-[#F84464] px-8 py-3 text-xs font-semibold transition hover:bg-[#e03554]"
          >
            Đặt vé xem phim ngay →
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <Film className="mb-3 text-[#F84464]" size={24} />
            <h3 className="text-sm font-semibold">Công nghệ chiếu chuẩn Quốc tế</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Hệ thống máy chiếu Laser 4K kết hợp âm thanh vòm Dolby Atmos chân thực từng khung hình.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <Sparkles className="mb-3 text-[#F84464]" size={24} />
            <h3 className="text-sm font-semibold">Đặt ghế trực tuyến tức thì</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Sơ đồ phòng chiếu trực quan, chọn vị trí ngồi yêu thích và nhận mã vé điện tử ngay lập tức.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <Coffee className="mb-3 text-[#F84464]" size={24} />
            <h3 className="text-sm font-semibold">Không gian giải trí toàn diện</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Khu vực sảnh chờ thoải mái, quầy bắp nước đa dạng hương vị phục vụ xuyên suốt các suất chiếu.
            </p>
          </div>
        </div>

        <h2 className="mb-6 text-lg font-semibold">Danh sách Cụm Rạp QuickShow</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CINEMA_BRANCHES.map((branch, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-[#121212] p-6">
              <h3 className="text-base font-semibold text-white">{branch.name}</h3>
              <p className="mt-3 flex items-start gap-2 text-xs text-gray-400">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#F84464]" />
                <span>{branch.address}</span>
              </p>
              <p className="mt-2 text-xs text-gray-300">{branch.screens}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}