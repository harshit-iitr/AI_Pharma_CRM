/**
 * Check whether the current authenticated user holds a specific RBAC permission.
 */
export function hasPermission(user, permissions, permissionSlug) {
  if (!user) return false;
  if (user.role === 'super_admin') return true;
  if (Array.isArray(permissions) && permissions.length > 0) {
    return permissions.includes(permissionSlug);
  }
  return user.role === 'admin';
}

export function canAccessAdminPanel(user, permissions) {
  if (!user) return false;
  return (
    ['admin', 'super_admin'].includes(user.role) ||
    hasPermission(user, permissions, 'admin.dashboard.view')
  );
}

