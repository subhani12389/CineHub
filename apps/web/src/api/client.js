const API_BASE = '/api/v1';
export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('cinehub_token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers,
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message || data.error?.message || 'API request failed');
        }
        return data;
    }
    catch (err) {
        console.error(`API Error [${endpoint}]:`, err.message);
        throw err;
    }
}
