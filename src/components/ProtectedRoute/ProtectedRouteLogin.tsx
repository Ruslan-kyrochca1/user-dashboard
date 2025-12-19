import { Navigate, Outlet } from 'react-router-dom';
import { publicRoutes } from '../../routes/publicRoutes';

const ProtectedRouteLogin = () => {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';
  if (isAuth) {
    return <Navigate to={publicRoutes.home} replace />;
  }
  return <Outlet />;
};

export default ProtectedRouteLogin;
