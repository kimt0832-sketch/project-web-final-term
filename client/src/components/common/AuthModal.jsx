'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { loginSchema, registerSchema } from '@/utils/validationSchemas';
import { loginUser, registerUser } from '@/services/authService';
import { useAuth } from '@/context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { loginSuccess } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
  });

  useEffect(() => {
    reset();
    setServerError('');
  }, [isRegister, isOpen, reset]);

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    setServerError('');
    try {
      const res = isRegister ? await registerUser(data) : await loginUser(data);
      if (res.success) {
        loginSuccess(res);
        onClose();
      }
    } catch (err) {
      setServerError(err?.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#121212] p-7 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {isRegister ? 'Đăng ký tài khoản' : 'Đăng nhập QuickShow'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {serverError && (
          <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {isRegister && (
            <div>
              <label className="mb-1 block text-xs text-gray-300">Họ và tên</label>
              <input
                {...register('name')}
                placeholder="Nguyễn Văn An"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
              />
              {errors.name && <p className="mt-1 text-[11px] text-red-400">{errors.name.message}</p>}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs text-gray-300">Email</label>
            <input
              {...register('email')}
              type="email"
              placeholder="user@gmail.com"
              className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
            />
            {errors.email && <p className="mt-1 text-[11px] text-red-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs text-gray-300">Mật khẩu</label>
            <input
              {...register('password')}
              type="password"
              placeholder="••••••"
              className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
            />
            {errors.password && (
              <p className="mt-1 text-[11px] text-red-400">{errors.password.message}</p>
            )}
          </div>

          {isRegister && (
            <div>
              <label className="mb-1 block text-xs text-gray-300">Xác nhận mật khẩu</label>
              <input
                {...register('confirmPassword')}
                type="password"
                placeholder="••••••"
                className="w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#F84464]"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-red-400">{errors.confirmPassword.message}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#F84464] py-2.5 text-xs font-semibold text-white transition hover:bg-[#e03554] disabled:opacity-50"
          >
            {isSubmitting ? 'Đang xử lý...' : isRegister ? 'Đăng ký' : 'Đăng nhập'}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-gray-400">
          {isRegister ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? '}
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="font-semibold text-[#F84464] hover:underline"
          >
            {isRegister ? 'Đăng nhập ngay' : 'Đăng ký ngay'}
          </button>
        </p>
      </div>
    </div>
  );
}