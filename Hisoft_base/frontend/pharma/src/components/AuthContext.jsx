import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [permissions, setPermissions] = useState([]);
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Assuming this endpoint returns user details + permissions + packages
                    const response = await api.get('/user/me');
                    setUser(response.data.user);
                    setPermissions(response.data.permissions || []);
                    setPackages(response.data.packages || []);
                } catch (error) {
                    console.error("Failed to fetch user permissions", error);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };
        
        fetchUser();
    }, []);

    const hasPermission = (permissionName) => {
        // System user (Super Admin) bypass
        if (user && !user.company_id) return true;
        return permissions.includes(permissionName);
    };

    const hasPackage = (packageName) => {
        if (user && !user.company_id) return true;
        return packages.includes(packageName);
    };

    return (
        <AuthContext.Provider value={{ user, permissions, hasPermission, hasPackage, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
