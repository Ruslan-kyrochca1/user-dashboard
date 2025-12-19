import { NavLink, Outlet } from 'react-router-dom';
import { dashboardKey, publicRoutes } from '../../routes/publicRoutes';
import classes from './DashboardLayout.module.scss';

const DashboardLayout = () => {
  return (
    <div className={classes.container}>
      <nav className={classes.navbar} aria-label="Dashboard navigation">
        <NavLink
          className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
          to={publicRoutes.dashboardPath(dashboardKey.profile)}
        >
          Profile
        </NavLink>
        <NavLink
          className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
          to={publicRoutes.dashboardPath(dashboardKey.setting)}
        >
          Setting
        </NavLink>
        <NavLink
          className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
          to={publicRoutes.dashboardPath(dashboardKey.state)}
        >
          State
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
