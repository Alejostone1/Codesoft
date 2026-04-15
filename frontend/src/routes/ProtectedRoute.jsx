import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleMatches = (user, allowedRoles) => {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  const role = user?.rol || user?.type;
  return allowedRoles.includes(role);
};

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { loading, isAuthenticated, user } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p className="text-lg">Validando sesión...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!roleMatches(user, allowedRoles)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
