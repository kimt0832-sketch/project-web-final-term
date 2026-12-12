'use client';

import { useEffect, useState } from 'react';
import { getAdminBookings } from '@/services/adminService';
import { formatVND } from '@/utils/formatCurrency';

export default function ListBookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getAdminBookings().then((res) => {
      if (res.success) setBookings(res.bookings);
    });
  }, []);

  return (
    <div>
      <h1 className="mb-8 text-xl font-bold">
        List <span className="text-[#F84464]">Bookings</span>
      </h1>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121212]">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F84464]/20 text-gray-200">
            <tr>
              <th className="px-5 py-3.5">User Name</th>
              <th className="px-5 py-3.5">Movie Name</th>
              <th className="px-5 py-3.5">Show Time</th>
              <th className="px-5 py-3.5">Seats</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-gray-300">
            {bookings.map((b) => (
              <tr key={b._id} className="hover:bg-white/5">
                <td className="px-5 py-3.5 font-medium text-white">{b.user?.name || 'Khách hàng'}</td>
                <td className="px-5 py-3.5">{b.show?.movie?.title}</td>
                <td className="px-5 py-3.5">
                  {b.show?.showDate} • {b.show?.showTime}
                </td>
                <td className="px-5 py-3.5">{b.seats?.join(', ')}</td>
                <td className="px-5 py-3.5 font-semibold text-[#F84464]">{formatVND(b.totalAmount)}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                      b.status === 'cancelled'
                        ? 'bg-red-500/15 text-red-400'
                        : 'bg-emerald-500/15 text-emerald-400'
                    }`}
                  >
                    {b.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}