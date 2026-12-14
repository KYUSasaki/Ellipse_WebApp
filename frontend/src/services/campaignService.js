import { loadToken, API_URL } from './authService.js';

/**
 * Busca as campanhas (mesas) do usuário logado.
 * @returns {Promise<{success: boolean, data?: any, message?: string}>}
 */
export const getMyCampaigns = async () => {
    const token = loadToken();
    if (!token) {
        return { success: false, message: "Usuário não autenticado." };
    }

    try {
        const response = await fetch(`${API_URL}/campaigns/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            return { success: true, data };
        } else {
            const errorData = await response.json();
            return { success: false, message: errorData.message || "Falha ao buscar campanhas." };
        }
    } catch (error) {
        console.error("Erro na requisição de campanhas:", error);
        return { success: false, message: "Erro de conexão com o servidor." };
    }
};

