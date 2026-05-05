import { useCallback, useEffect, useState } from 'react';

import { fetchUsers } from '../api/usersApi';

const useUsersListPage = () => {
    const [users, setUsers] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadList = useCallback(async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const data = await fetchUsers();
            setUsers(data);
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Unable to load users.',
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadList();
    }, [loadList]);

    return {
        users,
        errorMessage,
        loading,
        reload: loadList,
    };
};

export default useUsersListPage;
