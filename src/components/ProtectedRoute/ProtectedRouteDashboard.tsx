import { Navigate, Outlet } from 'react-router-dom';
import { publicRoutes } from '../../routes/publicRoutes';

const ProtectedRouteDashboard = () => {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';
  if (!isAuth) {
    return <Navigate to={publicRoutes.login} replace />;
  }
  return <Outlet />;
};

export default ProtectedRouteDashboard;
