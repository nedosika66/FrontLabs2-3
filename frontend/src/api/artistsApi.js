import httpClient from './httpClient';

export async function fetchArtists() {
    const { data } = await httpClient.get('/artists/');
    return data;
}
