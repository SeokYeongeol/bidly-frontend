import { create } from 'zustand';

const useAuthStore = create((set) => ({
    isLoggedIn: !!localStorage.getItem('accessToken'),

    login: (token) => {
        localStorage.setItem('accessToken', token);
        set({ isLoggedIn: true });
    },

    logout: () => {
        localStorage.removeItem('accessToken');
        set({ isLoggedIn: false });
    },
}));

export default useAuthStore;