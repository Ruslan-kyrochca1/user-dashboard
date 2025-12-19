import { NavLink, Outlet } from 'react-router-dom';
import { publicRoutes } from '../../routes/publicRoutes';
import classes from './RootLayout.module.scss';

const RootLayout = () => {
  return (
    <>
      <header>
        <nav className={classes.navbar} aria-label="Main navigation">
          <NavLink
            to={publicRoutes.home}
            end
            className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
            to={publicRoutes.dashboard}
          >
            Dashboard
          </NavLink>
          <NavLink
            className={({ isActive }) => `${classes['navbar__item']} ${isActive ? classes['navbar__item-active'] : ''}`}
            to={publicRoutes.login}
          >
            Регистрация
          </NavLink>
        </nav>
      </header>
      <main>
        <div className={classes.container}>
          <Outlet />
        </div>
      </main>
    </>
  );
};

export default RootLayout;
