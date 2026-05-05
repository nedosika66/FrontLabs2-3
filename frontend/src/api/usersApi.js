import httpClient from './httpClient';

export async function fetchUsers() {
    const { data } = await httpClient.get('/users/');
    return data;
}

export async function fetchUser(userId) {
    const { data } = await httpClient.get(`/users/${userId}/`);
    return data;
}

export async function createUser(body) {
    const { data } = await httpClient.post('/users/', body);
    return data;
}

export async function updateUser(userId, body) {
    const { data } = await httpClient.put(`/users/${userId}/`, body);
    return data;
}

export async function deleteUser(userId) {
    await httpClient.delete(`/users/${userId}/`);
}
