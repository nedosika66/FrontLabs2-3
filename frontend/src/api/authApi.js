import httpClient from './httpClient';

export async function fetchCsrfCookie() {
    await httpClient.get('/auth/csrf/');
}

export async function postLogin(body) {
    const { data } = await httpClient.post('/auth/login/', body);
    return data;
}

export async function postLogout() {
    await httpClient.post('/auth/logout/');
}

export async function fetchMe() {
    try {
        const { data } = await httpClient.get('/auth/me/');
        return data;
    } catch (err) {
        const status = err.response?.status;
        if (status === 401) {
            return null;
        }
        throw err;
    }
}
