import { Navigate } from 'react-router-dom';
import { getUserRole } from '../utils/auth';

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem('accessToken');
  const userRole = getUserRole();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // If not authorized, redirect based on role or to home
    if (userRole === 'CANDIDATE') return <Navigate to="/candidate-dashboard" replace />;
    if (userRole === 'RECRUITER' || userRole === 'ADMIN') return <Navigate to="/dashboard" replace />;
    
    return <Navigate to="/" replace />;
  }

  return children;
}
