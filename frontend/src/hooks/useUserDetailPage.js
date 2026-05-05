import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { fetchUser } from '../api/usersApi';

const useUserDetailPage = () => {
    const { id } = useParams();
    const [record, setRecord] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadRecord = useCallback(async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const data = await fetchUser(id);
            setRecord(data);
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Unable to load user.',
            );
            setRecord(null);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        loadRecord();
    }, [loadRecord]);

    return {
        record,
        errorMessage,
        loading,
        reload: loadRecord,
    };
};

export default useUserDetailPage;
