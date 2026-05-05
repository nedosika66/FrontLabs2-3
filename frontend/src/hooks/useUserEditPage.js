import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { fetchUser, updateUser } from '../api/usersApi';
import useAuth from './useAuth';
import { buildUserPayload } from '../utils/buildUserPayload';
import { mapUserToDraft } from '../utils/mapUserToDraft';

const useUserEditPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { roles } = useAuth();
    const [draft, setDraft] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            setLoading(true);
            setErrorMessage('');
            try {
                const data = await fetchUser(id);
                if (!cancelled) {
                    setDraft(mapUserToDraft(data));
                }
            } catch (err) {
                const detail = err.response?.data?.detail;
                if (!cancelled) {
                    setErrorMessage(
                        typeof detail === 'string'
                            ? detail
                            : 'Unable to load user.',
                    );
                    setDraft(null);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        load();

        return () => {
            cancelled = true;
        };
    }, [id]);

    const handleFieldChange = useCallback((event) => {
        const {
            checked,
            name,
            type,
            value,
        } = event.target;
        const nextValue = type === 'checkbox' ? checked : value;
        setDraft((prev) => (
            prev ? {
                ...prev,
                [name]: nextValue,
            } : prev
        ));
    }, []);

    const handleSubmit = useCallback(async (event) => {
        event.preventDefault();
        if (!draft) {
            return;
        }
        setSubmitting(true);
        setErrorMessage('');
        try {
            const payload = buildUserPayload(draft, {
                allowSuperuserField: roles.isSuperuser,
                requirePassword: false,
            });
            await updateUser(id, payload);
            navigate(`/users/${id}`);
        } catch (err) {
            const detail = err.response?.data;
            setErrorMessage(
                typeof detail === 'object'
                    ? JSON.stringify(detail)
                    : 'Unable to save user.',
            );
        } finally {
            setSubmitting(false);
        }
    }, [draft, id, navigate, roles.isSuperuser]);

    return {
        draft,
        errorMessage,
        handleFieldChange,
        handleSubmit,
        loading,
        roles,
        submitting,
    };
};

export default useUserEditPage;
