import { Link } from 'react-router-dom';

import Logout from './Logout';
import RoleBadge from './RoleBadge';

const MainNav = ({
    canViewUserDirectoryNav,
    isAuthenticated,
    roleLabel,
    onLogout,
    logoutDisabled,
}) => (
    <header className="top-nav">
        <div className="top-nav-brand">
            <Link className="top-nav-brand-link" to="/">
                Музична Лабораторія
            </Link>
        </div>
        <nav aria-label="Primary" className="top-nav-links">
            <Link className="top-nav-link" to="/">
                Головна
            </Link>
            <Link className="top-nav-link" to="/songs">
                Пісні
            </Link>
            <Link className="top-nav-link" to="/artists">
                Артисти
            </Link>
            <Link className="top-nav-link" to="/analytics">
                Аналітика
            </Link>
            {canViewUserDirectoryNav ? (
                <Link
                    className="top-nav-users-link"
                    to="/users"
                >
                    Користувачі
                </Link>
            ) : null}
        </nav>
        <div className="session">
            <RoleBadge label={roleLabel} />
            {isAuthenticated ? (
                <Logout disabled={logoutDisabled} onLogout={onLogout} />
            ) : (
                <Link className="button-link" to="/login">
                    Увійти
                </Link>
            )}
        </div>
    </header>
);

export default MainNav;
