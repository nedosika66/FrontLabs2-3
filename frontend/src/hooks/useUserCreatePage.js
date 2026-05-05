import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { createUser } from '../api/usersApi';
import useAuth from './useAuth';
import { buildUserPayload } from '../utils/buildUserPayload';

const initialDraft = () => ({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    is_staff: false,
    is_superuser: false,
    is_active: true,
});

const useUserCreatePage = () => {
    const navigate = useNavigate();
    const { roles } = useAuth();
    const [draft, setDraft] = useState(initialDraft);
    const [errorMessage, setErrorMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleFieldChange = useCallback((event) => {
        const {
            checked,
            name,
            type,
            value,
        } = event.target;
        const nextValue = type === 'checkbox' ? checked : value;
        setDraft((prev) => ({
            ...prev,
            [name]: nextValue,
        }));
    }, []);

    const handleSubmit = useCallback(async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setErrorMessage('');
        try {
            const payload = buildUserPayload(draft, {
                allowSuperuserField: roles.isSuperuser,
                requirePassword: true,
            });
            const created = await createUser(payload);
            navigate(`/users/${created.id}`);
        } catch (err) {
            if (err.message === 'Password is required for new users.') {
                setErrorMessage(err.message);
            } else {
                const detail = err.response?.data;
                setErrorMessage(
                    typeof detail === 'object'
                        ? JSON.stringify(detail)
                        : 'Unable to create user.',
                );
            }
        } finally {
            setSubmitting(false);
        }
    }, [draft, navigate, roles.isSuperuser]);

    return {
        draft,
        errorMessage,
        handleFieldChange,
        handleSubmit,
        roles,
        submitting,
    };
};

export default useUserCreatePage;
