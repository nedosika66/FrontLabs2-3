import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';

import {
    fetchCsrfCookie,
    fetchMe,
    postLogin,
    postLogout,
} from '../api/authApi';
import AuthContext from '../context/AuthContext';
import { resolveUserRoles } from '../utils/userRoles';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        const nextUser = await fetchMe();
        setUser(nextUser);
    }, []);

    useEffect(() => {
        let cancelled = false;

        const bootstrap = async () => {
            await fetchCsrfCookie();
            const nextUser = await fetchMe();
            if (!cancelled) {
                setUser(nextUser);
                setLoading(false);
            }
        };

        bootstrap();

        return () => {
            cancelled = true;
        };
    }, []);

    const login = useCallback(async (credentials) => {
        const loggedIn = await postLogin(credentials);
        setUser(loggedIn);
    }, []);

    const logout = useCallback(async () => {
        await postLogout();
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({
            user,
            loading,
            roles: resolveUserRoles(user),
            login,
            logout,
            refreshUser,
        }),
        [user, loading, login, logout, refreshUser],
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
