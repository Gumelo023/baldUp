import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RequireAuth({ children, admin = false }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <p className="text-center py-10">Polindo a sessão... ✨</p>;
  if (!user) return <Navigate to="/entrar" replace state={{ from: location.pathname }} />;
  if (admin && !isAdmin) return <Navigate to="/feed" replace />;
  return children;
}
