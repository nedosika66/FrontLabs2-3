import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { deleteUser } from '../api/usersApi';

const useUserDeleteAction = (userId) => {
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState('');
    const [deleting, setDeleting] = useState(false);

    const performDelete = useCallback(async () => {
        if (!userId) {
            return;
        }
        setDeleting(true);
        setErrorMessage('');
        try {
            await deleteUser(userId);
            navigate('/users');
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(
                typeof detail === 'string' ? detail : 'Unable to delete user.',
            );
        } finally {
            setDeleting(false);
        }
    }, [navigate, userId]);

    return {
        deleting,
        errorMessage,
        performDelete,
    };
};

export default useUserDeleteAction;
