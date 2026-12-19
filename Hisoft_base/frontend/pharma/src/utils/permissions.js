export const canCreate = (role) => ['admin', 'manager', 'editor', 'user'].includes(role);
export const canEdit = (role) => ['admin', 'manager', 'editor', 'user'].includes(role);
export const canDelete = (role) => ['admin', 'manager'].includes(role);
export const canManageUsers = (role) => ['admin', 'manager'].includes(role);
export const canViewAllCompanies = (role) => ['admin'].includes(role);

export const canEditRecord = (role, userId, recordOwnerId) => {
    if (['admin', 'manager', 'editor'].includes(role)) {
        return true;
    }
    if (role === 'user') {
        return userId === recordOwnerId;
    }
    return false;
};
