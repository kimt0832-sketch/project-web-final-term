import api from './api';
import { getStoredUsers, saveStoredUsers } from '@/utils/storageHelper';

// POST /api/auth/login
export const loginUser = async ({ email, password }) => {
  const users = getStoredUsers();
  const found = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!found) {
    throw { response: { data: { success: false, message: 'Email hoặc mật khẩu không chính xác' } } };
  }

  const { password: _, ...safeUser } = found;
  return {
    success: true,
    accessToken: `mock_access_${found._id}_${Date.now()}`,
    refreshToken: `mock_refresh_${found._id}_${Date.now()}`,
    user: safeUser,
  };
};

// POST /api/auth/register
export const registerUser = async ({ name, email, password }) => {
  const users = getStoredUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());

  if (exists) {
    throw { response: { data: { success: false, message: 'Email này đã được đăng ký' } } };
  }

  const newUser = {
    _id: `u_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    password,
    role: 'user',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=F84464&color=fff`,
  };

  saveStoredUsers([...users, newUser]);

  const { password: _, ...safeUser } = newUser;
  return {
    success: true,
    accessToken: `mock_access_${newUser._id}_${Date.now()}`,
    refreshToken: `mock_refresh_${newUser._id}_${Date.now()}`,
    user: safeUser,
  };
};