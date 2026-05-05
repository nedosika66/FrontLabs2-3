const UserEditorFields = ({
    draft,
    onFieldChange,
    passwordHelperText,
    showSuperuserField,
}) => (
    <>
        <label htmlFor="username">
            Username
            <input
                id="username"
                name="username"
                onChange={onFieldChange}
                required
                type="text"
                value={draft.username}
            />
        </label>
        <label htmlFor="email">
            Email
            <input
                id="email"
                name="email"
                onChange={onFieldChange}
                required
                type="email"
                value={draft.email}
            />
        </label>
        <label htmlFor="first_name">
            First name
            <input
                id="first_name"
                name="first_name"
                onChange={onFieldChange}
                type="text"
                value={draft.first_name}
            />
        </label>
        <label htmlFor="last_name">
            Last name
            <input
                id="last_name"
                name="last_name"
                onChange={onFieldChange}
                type="text"
                value={draft.last_name}
            />
        </label>
        <label htmlFor="password">
            Password
            <input
                autoComplete="new-password"
                id="password"
                name="password"
                onChange={onFieldChange}
                type="password"
                value={draft.password}
            />
            <small>{passwordHelperText}</small>
        </label>
        <label htmlFor="is_staff">
            <input
                checked={draft.is_staff}
                id="is_staff"
                name="is_staff"
                onChange={onFieldChange}
                type="checkbox"
            />
            Staff status
        </label>
        {showSuperuserField ? (
            <label htmlFor="is_superuser">
                <input
                    checked={draft.is_superuser}
                    id="is_superuser"
                    name="is_superuser"
                    onChange={onFieldChange}
                    type="checkbox"
                />
                Superuser
            </label>
        ) : null}
        <label htmlFor="is_active">
            <input
                checked={draft.is_active}
                id="is_active"
                name="is_active"
                onChange={onFieldChange}
                type="checkbox"
            />
            Active
        </label>
    </>
);

export default UserEditorFields;
