import { Outlet } from 'react-router-dom';

import useAuth from '../hooks/useAuth';
import MainNav from './MainNav';

const AppShell = () => {
    const {
        logout,
        roles,
    } = useAuth();

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="app-shell">
            <MainNav
                canViewUserDirectoryNav={roles.canViewUserDirectoryNav}
                isAuthenticated={roles.isAuthenticated}
                logoutDisabled={false}
                onLogout={handleLogout}
                roleLabel={roles.label}
            />
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AppShell;
