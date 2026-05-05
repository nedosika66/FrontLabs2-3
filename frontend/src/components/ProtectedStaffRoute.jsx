import { Navigate, Outlet } from 'react-router-dom';

import useAuth from '../hooks/useAuth';
import LoadingScreen from './LoadingScreen';

const ProtectedStaffRoute = () => {
    const { loading, roles, user } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }
    if (!user) {
        return <Navigate replace to="/login" />;
    }
    if (!roles.canViewUserDirectoryNav) {
        return <Navigate replace to="/" />;
    }
    return <Outlet />;
};

export default ProtectedStaffRoute;
