export function buildUserPayload(draft, options) {
    const {
        allowSuperuserField,
        requirePassword,
    } = options;
    const passwordValue = draft.password.trim();
    if (requirePassword && passwordValue.length === 0) {
        throw new Error('Password is required for new users.');
    }
    const payload = {
        username: draft.username.trim(),
        email: draft.email.trim(),
        first_name: draft.first_name.trim(),
        last_name: draft.last_name.trim(),
        is_staff: draft.is_staff,
        is_active: draft.is_active,
    };
    if (allowSuperuserField) {
        payload.is_superuser = draft.is_superuser;
    }
    if (passwordValue.length > 0) {
        payload.password = passwordValue;
    }
    return payload;
}
