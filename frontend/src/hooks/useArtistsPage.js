import { useCallback, useEffect, useState } from 'react';

import { fetchArtists } from '../api/artistsApi';

const useArtistsPage = () => {
    const [artists, setArtists] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadArtists = useCallback(async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const data = await fetchArtists();
            setArtists(data);
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Не вдалося завантажити артистів.',
            );
            setArtists([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadArtists();
    }, [loadArtists]);

    return {
        artists,
        errorMessage,
        loading,
        reload: loadArtists,
    };
};

export default useArtistsPage;
