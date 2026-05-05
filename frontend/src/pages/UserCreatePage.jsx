import UserEditorFields from '../components/UserEditorFields';
import useUserCreatePage from '../hooks/useUserCreatePage';

const UserCreatePage = () => {
    const {
        draft,
        errorMessage,
        handleFieldChange,
        handleSubmit,
        roles,
        submitting,
    } = useUserCreatePage();

    return (
        <section className="user-form-page">
            <h1>New user</h1>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            <form className="card" onSubmit={handleSubmit}>
                <UserEditorFields
                    draft={draft}
                    onFieldChange={handleFieldChange}
                    passwordHelperText="Required for new accounts."
                    showSuperuserField={roles.isSuperuser}
                />
                <button disabled={submitting} type="submit">
                    {submitting ? 'Saving…' : 'Create user'}
                </button>
            </form>
        </section>
    );
};

export default UserCreatePage;
