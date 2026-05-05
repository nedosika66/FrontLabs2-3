import { Link } from 'react-router-dom';

import UserEditorFields from '../components/UserEditorFields';
import useUserEditPage from '../hooks/useUserEditPage';

const UserEditPage = () => {
    const {
        draft,
        errorMessage,
        handleFieldChange,
        handleSubmit,
        loading,
        roles,
        submitting,
    } = useUserEditPage();

    if (loading) {
        return <p>Loading editor…</p>;
    }
    if (!draft) {
        return (
            <section>
                <p className="error" role="alert">
                    {errorMessage}
                </p>
                <Link to="/users">Back to list</Link>
            </section>
        );
    }

    return (
        <section className="user-form-page">
            <h1>Edit user</h1>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            <form className="card" onSubmit={handleSubmit}>
                <UserEditorFields
                    draft={draft}
                    onFieldChange={handleFieldChange}
                    passwordHelperText="Leave blank to keep the existing password."
                    showSuperuserField={roles.isSuperuser}
                />
                <button disabled={submitting} type="submit">
                    {submitting ? 'Saving…' : 'Save changes'}
                </button>
            </form>
        </section>
    );
};

export default UserEditPage;
