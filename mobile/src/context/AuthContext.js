import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStorageData = async () => {
      const storagedUser = await AsyncStorage.getItem('@Auth:user');

      if (storagedUser) {
        setUser(JSON.parse(storagedUser));
      }
      setLoading(false);
    };

    loadStorageData();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      setUser(response.data);
      await AsyncStorage.setItem('@Auth:user', JSON.stringify(response.data));
    } catch (error) {
      console.error('Login error', error.response?.data || error.message);
      throw error;
    }
  };

  const register = async (name, email, password, role = 'client') => {
    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      setUser(response.data);
      await AsyncStorage.setItem('@Auth:user', JSON.stringify(response.data));
    } catch (error) {
      console.error('Register error', error.response?.data || error.message);
      throw error;
    }
  };

  const logout = async () => {
    await AsyncStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
