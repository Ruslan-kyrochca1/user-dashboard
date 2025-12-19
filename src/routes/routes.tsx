import { createRoutesFromElements, Route } from 'react-router-dom';
import { dashboardKey, publicRoutes } from './publicRoutes';
import Login from '../pages/Login/Login';
import Dashboard from '../pages/Dashboard/Dashboard';
import ProfileDashboard from '../pages/ProfileDashboard/ProfileDashboard';
import SettingsDashboard from '../pages/SettingsDashboard/SettingsDashboard';
import StateDashboard from '../pages/StateDashboard/StateDashboard';
import RootLayout from '../components/RootLayout/RootLayout';
import Home from '../pages/Home/Home';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRouteDashboard';
import DashboardLayout from '../components/DashboardLayout/DashboardLayout';
import { stateDashboardLoader } from '../pages/StateDashboard/StateDashboard.loader';
import ProtectedRouteLogin from '../components/ProtectedRoute/ProtectedRouteLogin';

export const routes = createRoutesFromElements(
  <>
    <Route path={publicRoutes.home} Component={RootLayout}>
      <Route index Component={Home} />
      <Route Component={ProtectedRouteLogin}>
        <Route path={publicRoutes.login} Component={Login} />
      </Route>
      <Route Component={ProtectedRoute}>
        <Route path={publicRoutes.dashboard} Component={DashboardLayout}>
          <Route index Component={Dashboard} />
          <Route path={`${dashboardKey.profile}`} Component={ProfileDashboard} />
          <Route path={dashboardKey.setting} Component={SettingsDashboard} />
          <Route path={`${dashboardKey.state}`} loader={stateDashboardLoader} Component={StateDashboard} />
        </Route>
      </Route>
    </Route>
  </>
);
