import { useCallback, useEffect, useState } from 'react';

import { fetchDashboardData } from '../api/dashboardWebApi';

const useAnalyticsPage = () => {
    const [data, setData] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const payload = await fetchDashboardData();
            setData(payload);
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Не вдалося завантажити аналітику.',
            );
            setData(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    return {
        data,
        errorMessage,
        loading,
        reload: loadData,
    };
};

export default useAnalyticsPage;
