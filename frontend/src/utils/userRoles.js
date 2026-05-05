export function resolveUserRoles(user) {
    if (!user) {
        return {
            isAuthenticated: false,
            isStaff: false,
            isSuperuser: false,
            canManageUsers: false,
            canViewUserDirectoryNav: false,
            label: 'Гість',
        };
    }
    const isStaff = Boolean(user.is_staff);
    const isSuperuser = Boolean(user.is_superuser);
    let label = 'Користувач';
    if (isSuperuser) {
        label = 'Суперкористувач';
    } else if (isStaff) {
        label = 'Персонал';
    }
    return {
        isAuthenticated: true,
        isStaff,
        isSuperuser,
        canManageUsers: isStaff,
        canViewUserDirectoryNav: isStaff || isSuperuser,
        label,
    };
}
