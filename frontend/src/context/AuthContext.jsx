import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
    saveToken, 
    loadToken, 
    removeToken, 
    fetchUser, 
    login as apiLogin,
    register as apiRegister
} from '../services/authService.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(loadToken());
    const [page, setPage] = useState('login');

    useEffect(() => {
        const checkUser = async () => {
            const userData = await fetchUser(token);
            if (userData) {
                setUser(userData);
                setPage('dashboard');
            } else {
                setUser(null);
                setPage('login');
            }
            setLoading(false);
        };

        if (token) {
            checkUser();
        } else {
            setLoading(false);
        }
    }, [token]);

    const login = async (email, senha) => {
        setLoading(true);
        const result = await apiLogin(email, senha);
        if (result.success) {
            saveToken(result.token);
            setToken(result.token);
        } else {
            alert(`Erro de login: ${result.message}`);
        }
        setLoading(false);
    };
    
    const register = async (formData) => {
        setLoading(true);
        const result = await apiRegister(formData);
        setLoading(false);
        return result;
    };

    const logout = () => {
        removeToken();
        setToken(null);
        setUser(null);
        setPage('login');
    };

    const value = { user, token, loading, login, logout, register, page, setPage };
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};