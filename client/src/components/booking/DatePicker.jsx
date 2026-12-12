'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DatePicker({
  availableDates = [],
  selectedDate,
  onSelectDate,
  onBookNow,
}) {
  const [dateOffset, setDateOffset] = useState(0);
  const VISIBLE_COUNT = 5;

  useEffect(() => {
    setDateOffset(0);
  }, [availableDates]);

  const visibleDates = availableDates.slice(dateOffset, dateOffset + VISIBLE_COUNT);

  const handleSlideDates = (direction) => {
    if (direction === -1) {
      setDateOffset((prev) => Math.max(0, prev - 1));
    } else {
      setDateOffset((prev) =>
        prev + VISIBLE_COUNT < availableDates.length ? prev + 1 : prev
      );
    }
  };

  return (
    <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#F84464]/30 bg-[#F84464]/10 p-7 md:flex-row">
      <div>
        <p className="mb-4 text-sm font-semibold">Chọn ngày</p>
        {availableDates.length === 0 ? (
          <p className="text-xs text-gray-400">Chưa có lịch chiếu cho phim này.</p>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={dateOffset === 0}
              onClick={() => handleSlideDates(-1)}
              className="p-1 text-gray-400 transition hover:text-white disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            {visibleDates.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => onSelectDate(d.value)}
                className={`flex h-14 w-12 flex-col items-center justify-center rounded-lg text-xs transition ${
                  selectedDate === d.value
                    ? 'bg-[#F84464] font-semibold text-white'
                    : 'border border-white/15 bg-[#121212] text-gray-300 hover:border-[#F84464]'
                }`}
              >
                <span>{d.label}</span>
                <span className="mt-0.5 text-sm font-bold">{d.day}</span>
              </button>
            ))}
            <button
              type="button"
              disabled={dateOffset + VISIBLE_COUNT >= availableDates.length}
              onClick={() => handleSlideDates(1)}
              className="p-1 text-gray-400 transition hover:text-white disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onBookNow}
        className="rounded-lg bg-[#F84464] px-9 py-3 text-xs font-semibold transition hover:bg-[#e03554]"
      >
        Mua vé
      </button>
    </div>
  );
}