import { Link } from 'react-router-dom';

import TwoStepDeleteButton from '../components/TwoStepDeleteButton';
import useAuth from '../hooks/useAuth';
import useUserDeleteAction from '../hooks/useUserDeleteAction';
import useUserDetailPage from '../hooks/useUserDetailPage';

const UserDetailPage = () => {
    const { user: sessionUser } = useAuth();
    const {
        errorMessage,
        loading,
        record,
    } = useUserDetailPage();

    const {
        deleting,
        errorMessage: deleteError,
        performDelete,
    } = useUserDeleteAction(record?.id);

    if (loading) {
        return <p>Loading profile…</p>;
    }
    if (!record) {
        return (
            <section>
                <p className="error" role="alert">
                    {errorMessage}
                </p>
                <Link to="/users">Back to list</Link>
            </section>
        );
    }

    const selfRow = sessionUser && record.id === sessionUser.id;

    return (
        <section>
            <header className="page-header">
                <h1>{record.username}</h1>
                <div className="page-actions">
                    <Link className="button-link" to={`/users/${record.id}/edit`}>
                        Edit
                    </Link>
                    <TwoStepDeleteButton
                        busy={deleting}
                        disabled={selfRow}
                        onConfirm={performDelete}
                    />
                    <Link className="button-link" to="/users">
                        Back to list
                    </Link>
                </div>
            </header>
            {deleteError ? (
                <p className="error" role="alert">
                    {deleteError}
                </p>
            ) : null}
            {selfRow ? (
                <p>You cannot delete the account you are signed in with.</p>
            ) : null}
            <dl className="detail-grid">
                <dt>Email</dt>
                <dd>{record.email}</dd>
                <dt>First name</dt>
                <dd>{record.first_name}</dd>
                <dt>Last name</dt>
                <dd>{record.last_name}</dd>
                <dt>Staff</dt>
                <dd>{record.is_staff ? 'Yes' : 'No'}</dd>
                <dt>Superuser</dt>
                <dd>{record.is_superuser ? 'Yes' : 'No'}</dd>
                <dt>Active</dt>
                <dd>{record.is_active ? 'Yes' : 'No'}</dd>
            </dl>
        </section>
    );
};

export default UserDetailPage;
