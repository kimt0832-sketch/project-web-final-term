'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Search, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getMovies } from '@/services/movieService';
import AuthModal from './AuthModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [openAuth, setOpenAuth] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies().then((res) => {
      if (res.success) setMovies(res.movies);
    });
  }, []);

  const filteredMovies = keyword.trim()
    ? movies.filter(
        (m) =>
          m.title.toLowerCase().includes(keyword.toLowerCase()) ||
          m.genre?.some((g) => g.toLowerCase().includes(keyword.toLowerCase()))
      )
    : [];

  const handleProfileClick = () => {
    if (!user) return;
    router.push(user.role === 'admin' ? '/admin' : '/my-bookings');
  };

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 md:px-14">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          <span className="text-[#F84464]">Quick</span>
          <span className="text-white">Show</span>
        </Link>

        {/* Menu trung tâm Desktop */}
        <nav className="hidden items-center gap-7 rounded-full border border-white/15 bg-black/65 px-8 py-2.5 text-xs font-medium backdrop-blur-md md:flex">
          <Link href="/" className={pathname === '/' ? 'text-[#F84464]' : 'text-gray-200 hover:text-white'}>
            Home
          </Link>
          <Link href="/#now-showing" className="text-gray-200 hover:text-white">
            Movies
          </Link>
          <Link
            href="/theatres"
            className={pathname === '/theatres' ? 'text-[#F84464]' : 'text-gray-200 hover:text-white'}
          >
            Theatres
          </Link>
          <Link href="/#trailers" className="text-gray-200 hover:text-white">
            Releases
          </Link>
        </nav>

        {/* Search & User */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setOpenSearch(!openSearch)}
              className="rounded-full p-2 text-gray-200 transition hover:bg-white/10 hover:text-white"
            >
              <Search size={18} />
            </button>

            {openSearch && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-white/15 bg-[#121212] p-3 shadow-2xl">
                <input
                  autoFocus
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Tìm tên phim, thể loại..."
                  className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3 py-2 text-xs text-white outline-none focus:border-[#F84464]"
                />
                {keyword.trim() && (
                  <div className="mt-2 max-h-60 space-y-1.5 overflow-y-auto">
                    {filteredMovies.length === 0 ? (
                      <p className="py-2 text-center text-xs text-gray-400">Không tìm thấy phim</p>
                    ) : (
                      filteredMovies.map((m) => (
                        <button
                          key={m._id}
                          onClick={() => {
                            setOpenSearch(false);
                            setKeyword('');
                            router.push(`/movies/${m._id}`);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-white/10"
                        >
                          <img src={m.posterUrl} alt={m.title} className="h-10 w-7 rounded object-cover" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-white">{m.title}</p>
                            <p className="truncate text-[10px] text-gray-400">{m.genre?.join(', ')}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <button
                onClick={handleProfileClick}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-medium text-white transition hover:border-[#F84464]"
              >
                <img
                  src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=F84464&color=fff`}
                  alt={user.name}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="max-w-[90px] truncate">{user.name}</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  router.push('/');
                }}
                title="Đăng xuất"
                className="rounded-full bg-white/10 p-2 text-gray-300 transition hover:bg-[#F84464] hover:text-white"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setOpenAuth(true)}
              className="rounded-full bg-[#F84464] px-6 py-2 text-xs font-semibold text-white transition hover:bg-[#e03554]"
            >
              Log in
            </button>
          )}

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 text-gray-300 md:hidden"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="border-b border-white/10 bg-[#121212] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-xs">
            <Link href="/" onClick={() => setMobileMenu(false)}>Home</Link>
            <Link href="/#now-showing" onClick={() => setMobileMenu(false)}>Movies</Link>
            <Link href="/theatres" onClick={() => setMobileMenu(false)}>Theatres</Link>
            <Link href="/#trailers" onClick={() => setMobileMenu(false)}>Releases</Link>
          </div>
        </div>
      )}

      <AuthModal isOpen={openAuth} onClose={() => setOpenAuth(false)} />
    </>
  );
}