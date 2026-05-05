import { useCallback, useEffect, useState } from 'react';

import { fetchSongs } from '../api/songsApi';

const useSongsPage = () => {
    const [songs, setSongs] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadSongs = useCallback(async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const data = await fetchSongs();
            setSongs(data);
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Не вдалося завантажити пісні.',
            );
            setSongs([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSongs();
    }, [loadSongs]);

    return {
        songs,
        errorMessage,
        loading,
        reload: loadSongs,
    };
};

export default useSongsPage;
