import axios from 'axios';

import { readCsrfToken } from '../utils/readCsrfToken';

const mutating = new Set(['post', 'put', 'patch', 'delete']);

const httpClient = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
});

httpClient.interceptors.request.use((config) => {
    const method = (config.method || 'get').toLowerCase();
    if (mutating.has(method)) {
        const token = readCsrfToken();
        const headers = config.headers || {};
        if (token) {
            headers['X-CSRFToken'] = token;
        }
        return { ...config, headers };
    }
    return config;
});

export default httpClient;
