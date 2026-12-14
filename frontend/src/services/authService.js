const API_URL = import.meta.env.VITE_API_URL;

const saveToken = (token) => localStorage.setItem('token', token);
const loadToken = () => localStorage.getItem('token');
const removeToken = () => localStorage.removeItem('token');

const fetchUser = async (token) => {
    if (!token) return null;
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            return await response.json();
        }
        removeToken();
        return null;
    } catch (error) {
        console.error("Erro ao buscar usuário:", error);
        removeToken();
        return null;
    }
};

const login = async (email, senha) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });
        if (response.ok) {
            const data = await response.json();
            return { success: true, token: data.token };
        }
        const errorData = await response.json();
        return { success: false, message: errorData.message };
    } catch (error) {
        return { success: false, message: "Erro de conexão com o servidor." };
    }
};

const register = async (formData) => {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (response.ok) return { success: true };
        const errorData = await response.json();
        return { success: false, message: errorData.message };
    } catch (error) {
        return { success: false, message: "Erro de conexão com o servidor." };
    }
};

export { 
    saveToken, 
    loadToken, 
    removeToken, 
    fetchUser, 
    login, 
    register,
    API_URL
};

