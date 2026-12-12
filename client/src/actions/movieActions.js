'use server';

import { revalidatePath } from 'next/cache';

export async function addMovieServerAction(prevState, formData) {
  const title = formData.get('title')?.toString().trim();
  const description = formData.get('description')?.toString().trim();
  const genreRaw = formData.get('genre')?.toString().trim();
  const duration = formData.get('duration')?.toString().trim() || '2h 05m';
  const releaseDate = formData.get('releaseDate')?.toString().trim() || '2026-12-15';
  const posterUrl = formData.get('posterUrl')?.toString().trim();
  const bannerUrl = formData.get('bannerUrl')?.toString().trim() || posterUrl;
  const trailerUrl =
    formData.get('trailerUrl')?.toString().trim() || 'https://www.youtube.com/watch?v=d96cjJhvlMA';

  if (!title || !description || !genreRaw || !posterUrl) {
    return {
      success: false,
      message: 'Vui lòng nhập đầy đủ Tên phim, Mô tả, Thể loại và Link Poster.',
    };
  }

  const payload = {
    title,
    description,
    genre: genreRaw.split(',').map((g) => g.trim()).filter(Boolean),
    duration,
    releaseDate,
    posterUrl,
    bannerUrl,
    trailerUrl,
  };

  revalidatePath('/');

  return {
    success: true,
    message: 'Đã xử lý thêm phim qua Next.js Server Action!',
    movieData: payload,
  };
}