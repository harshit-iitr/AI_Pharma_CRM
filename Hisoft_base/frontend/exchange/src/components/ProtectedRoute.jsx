import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { canAccessAdminPanel } from '../utils/permissions';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, user, permissions, token } = useSelector((state) => state.auth);
  const location = useLocation();

  const hasToken = isAuthenticated || !!token || !!localStorage.getItem('token');

  if (!hasToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !canAccessAdminPanel(user, permissions)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
