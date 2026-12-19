import React from 'react';
import { useAuth } from './AuthContext';

/**
 * A wrapper component for Button-Level Granular Control.
 * Only renders its children if the current user has the required permission.
 * 
 * Usage:
 * <Can perform="btn_delete_user">
 *     <button>Delete User</button>
 * </Can>
 */
export const Can = ({ perform, children }) => {
    const { hasPermission, loading } = useAuth();

    if (loading) return null;

    if (hasPermission(perform)) {
        return <>{children}</>;
    }

    return null;
};

export default Can;
