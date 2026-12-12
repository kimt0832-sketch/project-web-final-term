'use client';

import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getAdminShows, deleteShow } from '@/services/adminService';
import { formatVND } from '@/utils/formatCurrency';

export default function ListShowsPage() {
  const [shows, setShows] = useState([]);

  const fetchShows = async () => {
    const res = await getAdminShows();
    if (res.success) setShows(res.shows);
  };

  useEffect(() => {
    fetchShows();
  }, []);

  const handleDelete = async (id) => {
    const res = await deleteShow(id);
    if (res.success) fetchShows();
  };

  return (
    <div>
      <h1 className="mb-8 text-xl font-bold">
        List <span className="text-[#F84464]">Shows</span>
      </h1>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121212]">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F84464]/20 text-gray-200">
            <tr>
              <th className="px-5 py-3.5">Movie Name</th>
              <th className="px-5 py-3.5">Show Time</th>
              <th className="px-5 py-3.5">Total Bookings</th>
              <th className="px-5 py-3.5">Earnings</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-gray-300">
            {shows.map((s) => {
              const soldCount = s.occupiedSeats?.length || 0;
              const earnings = soldCount * (s.price || 0);
              return (
                <tr key={s._id} className="hover:bg-white/5">
                  <td className="px-5 py-3.5 font-medium text-white">{s.movie?.title}</td>
                  <td className="px-5 py-3.5">
                    {s.showDate} • {s.showTime}
                  </td>
                  <td className="px-5 py-3.5">{soldCount}</td>
                  <td className="px-5 py-3.5 font-semibold text-[#F84464]">{formatVND(earnings)}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => handleDelete(s._id)}
                      title="Xóa suất chiếu"
                      className="rounded-lg bg-red-500/15 p-2 text-red-400 transition hover:bg-red-500 hover:text-white"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}