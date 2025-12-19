import { redirect } from 'react-router-dom';
import { publicRoutes } from '../../routes/publicRoutes';
import type { UserData } from '../../types/types';

export const profileDashboardLoader = () => {
  const userString = localStorage.getItem('user');

  if (!userString) {
    return redirect(publicRoutes.login);
  }

  try {
    const user = JSON.parse(userString) as UserData;
    return user;
  } catch {
    return redirect(publicRoutes.login);
  }
};
