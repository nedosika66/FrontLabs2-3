import { Link } from 'react-router-dom';

import UserTable from '../components/UserTable';
import useUsersListPage from '../hooks/useUsersListPage';

const UsersListPage = () => {
    const {
        errorMessage,
        loading,
        reload,
        users,
    } = useUsersListPage();

    if (loading) {
        return <p>Loading directory…</p>;
    }

    return (
        <section className="users-directory">
            <header className="page-header">
                <h1>Користувачі</h1>
                <div className="page-actions">
                    <button onClick={reload} type="button">
                        Refresh
                    </button>
                    <Link className="button-link" to="/users/new">
                        New user
                    </Link>
                </div>
            </header>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            <UserTable users={users} />
        </section>
    );
};

export default UsersListPage;
