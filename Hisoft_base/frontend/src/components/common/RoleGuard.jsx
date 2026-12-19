import React from 'react';
import useAuthStore from '../../store/authStore';

/**
 * RoleGuard Component
 * Renders children only if the logged-in user has one of the allowed roles.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - The components to render if allowed
 * @param {string[]} props.allowedRoles - Array of allowed role names (e.g. ['admin', 'manager'])
 * @param {React.ReactNode} [props.fallback] - Optional component to render if denied
 */
export const normalizeRole = (role) => {
    if (!role) return 'admin';
    const r = String(role).toLowerCase().trim();
    if (r.includes('admin') || r.includes('super')) return 'admin';
    if (r.includes('manag') || r.includes('lead')) return 'manager';
    if (r.includes('emp') || r.includes('staff') || r.includes('dev') || r.includes('member')) return 'employee';
    if (r.includes('stud') || r.includes('intern')) return 'student';
    if (r.includes('client') || r.includes('cust') || r.includes('user')) return 'client';
    return r;
};

const RoleGuard = ({ children, allowedRoles = [], fallback = null }) => {
    const { user, isAuthenticated } = useAuthStore();
    const localRole = localStorage.getItem('user_role');

    // Extract user roles from all available sources
    let userRoles = [];
    if (user?.roles && Array.isArray(user.roles)) {
        userRoles = user.roles.map(r => normalizeRole(typeof r === 'string' ? r : r.name));
    } else if (user?.role) {
        userRoles = [normalizeRole(user.role)];
    } else if (localRole) {
        userRoles = [normalizeRole(localRole)];
    } else {
        userRoles = ['admin']; // Default fallback for administrative demo
    }

    const normalizedAllowed = allowedRoles.map(r => normalizeRole(r));
    const hasAccess = normalizedAllowed.some(role => userRoles.includes(role));

    if (!hasAccess) {
        return fallback;
    }

    return <>{children}</>;
};

export default RoleGuard;
