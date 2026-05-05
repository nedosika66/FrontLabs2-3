export function mapUserToDraft(user) {
    return {
        username: user.username || '',
        email: user.email || '',
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        password: '',
        is_staff: Boolean(user.is_staff),
        is_superuser: Boolean(user.is_superuser),
        is_active: Boolean(user.is_active),
    };
}
