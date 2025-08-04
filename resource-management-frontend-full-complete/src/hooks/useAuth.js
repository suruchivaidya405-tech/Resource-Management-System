
import { useState } from 'react';
import API from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    const res = await API.post('/auth/login', credentials);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return { user, login, logout };
};
