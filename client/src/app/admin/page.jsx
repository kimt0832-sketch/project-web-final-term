'use client';

import { useEffect, useState } from 'react';
import { Ticket, DollarSign, Film, Users, Star } from 'lucide-react';
import { getAdminDashboard } from '@/services/adminService';
import { formatVND } from '@/utils/formatCurrency';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeMovies: 0,
    totalUsers: 0,
  });
  const [activeMovies, setActiveMovies] = useState([]);

  useEffect(() => {
    getAdminDashboard().then((res) => {
      if (res.success) {
        setStats(res.stats);
        setActiveMovies(res.activeMovies || []);
      }
    });
  }, []);

  const statCards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: Ticket },
    { label: 'Total Revenue', value: formatVND(stats.totalRevenue), icon: DollarSign },
    { label: 'Active Movies', value: stats.activeMovies, icon: Film },
    { label: 'Total Users', value: stats.totalUsers, icon: Users },
  ];

  return (
    <div>
      <h1 className="mb-8 text-xl font-bold">
        Admin <span className="text-[#F84464]">Dashboard</span>
      </h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-between rounded-2xl border border-[#F84464]/30 bg-[#F84464]/10 p-5"
            >
              <div>
                <p className="text-xs text-gray-300">{card.label}</p>
                <p className="mt-2 text-xl font-bold text-white">{card.value}</p>
              </div>
              <div className="rounded-xl bg-[#F84464]/20 p-3 text-[#F84464]">
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="mt-12 mb-6 text-base font-semibold">Active Movies</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {activeMovies.map((m) => (
          <div
            key={m._id}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-3"
          >
            <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-black">
              <img
                src={m.posterUrl}
                alt={m.title}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <h3 className="mt-3 truncate text-sm font-semibold">{m.title}</h3>
            <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
              <span>{m.releaseDate}</span>
              <span className="flex items-center gap-1 text-gray-200">
                <Star size={13} className="fill-[#F84464] text-[#F84464]" /> {m.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}