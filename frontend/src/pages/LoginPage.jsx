import { Navigate } from 'react-router-dom';

import Login from '../components/Login';
import useAuth from '../hooks/useAuth';
import useLoginPageState from '../hooks/useLoginPageState';

const LoginPage = () => {
    const { user } = useAuth();
    const {
        errorMessage,
        handlePasswordChange,
        handleSubmit,
        handleUsernameChange,
        password,
        submitting,
        username,
    } = useLoginPageState();

    if (user) {
        return <Navigate replace to="/" />;
    }

    return (
        <Login
            errorMessage={errorMessage}
            onPasswordChange={handlePasswordChange}
            onSubmit={handleSubmit}
            onUsernameChange={handleUsernameChange}
            password={password}
            submitting={submitting}
            username={username}
        />
    );
};

export default LoginPage;
