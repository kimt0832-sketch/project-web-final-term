'use client';

import { X, CheckCircle2, AlertCircle } from 'lucide-react';

export default function NotificationModal({ isOpen, title, message, type = 'info', onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#121212] p-6 text-center shadow-2xl"
      >
        <div className="flex justify-end">
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F84464]/15 text-[#F84464]">
          {type === 'success' ? <CheckCircle2 size={26} /> : <AlertCircle size={26} />}
        </div>

        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-gray-300">{message}</p>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-[#F84464] py-2.5 text-xs font-semibold text-white transition hover:bg-[#e03554]"
        >
          Đóng
        </button>
      </div>
    </div>
  );
}