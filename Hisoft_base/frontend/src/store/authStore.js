import { create } from 'zustand';
import api from '../lib/axios';

const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem('auth_token') || null,
    isAuthenticated: !!localStorage.getItem('auth_token'),
    isLoading: false,
    error: null,

    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/register', userData);
            const { access_token, user } = response.data;
            
            localStorage.setItem('auth_token', access_token);
            set({ token: access_token, user: user, isAuthenticated: true, isLoading: false });
            return response.data;
        } catch (error) {
            set({ 
                error: error.response?.data?.message || 'Registration failed', 
                isLoading: false 
            });
            throw error;
        }
    },

    login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/login', credentials);
            const { access_token, user } = response.data;
            
            localStorage.setItem('auth_token', access_token);
            set({ token: access_token, user: user, isAuthenticated: true, isLoading: false });
            return response.data;
        } catch (error) {
            set({ 
                error: error.response?.data?.message || 'Login failed', 
                isLoading: false 
            });
            throw error;
        }
    },

    fetchUser: async () => {
        const token = localStorage.getItem('auth_token');
        if (!token) return;

        set({ isLoading: true });
        try {
            const response = await api.get('/auth/user');
            set({ user: response.data, isAuthenticated: true, isLoading: false });
        } catch (error) {
            localStorage.removeItem('auth_token');
            set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        }
    },

    logout: async () => {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            localStorage.removeItem('auth_token');
            set({ user: null, token: null, isAuthenticated: false });
        }
    },
}));

export default useAuthStore;
