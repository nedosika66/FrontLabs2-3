import { useCallback, useState } from 'react';

import useAuth from './useAuth';

const parseErrorMessage = (err) => {
    const detail = err.response?.data?.detail;
    if (typeof detail === 'string') {
        return detail;
    }
    if (Array.isArray(detail)) {
        return detail.map((item) => item.msg || JSON.stringify(item)).join(' ');
    }
    return 'Unable to sign in.';
};

const useLoginPageState = () => {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = useCallback(async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setErrorMessage('');
        try {
            await login({ username, password });
        } catch (err) {
            setErrorMessage(parseErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    }, [login, username, password]);

    const handleUsernameChange = useCallback((event) => {
        setUsername(event.target.value);
    }, []);

    const handlePasswordChange = useCallback((event) => {
        setPassword(event.target.value);
    }, []);

    return {
        username,
        password,
        errorMessage,
        submitting,
        handleSubmit,
        handleUsernameChange,
        handlePasswordChange,
    };
};

export default useLoginPageState;
