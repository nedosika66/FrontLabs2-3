import httpClient from './httpClient';

export async function fetchSongs() {
    const { data } = await httpClient.get('/songs/');
    return data;
}
