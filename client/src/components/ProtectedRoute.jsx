import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  if (loading) return <p role="status" className="p-8 text-muted">Opening your shelf...</p>;
  // Remember the page they wanted, so login can send them there
  if (!user) return <Navigate to="/login" state={{ from: pathname }} replace />;
  return <Outlet />;
}