import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAccessToken, getUserRole } from '../utils/auth';

export default function RoleProtectedRoute({ children, allowedRoles }) {
  const token = getAccessToken();
  const userRole = getUserRole();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
