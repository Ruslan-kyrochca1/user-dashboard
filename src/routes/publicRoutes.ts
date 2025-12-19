import type { dashboardItemsType } from '../types/types';

export const dashboardKey = {
  profile: 'profile',
  setting: 'setting',
  state: 'state',
} as const;

export const publicRoutes = {
  home: '/',
  login: '/login',
  dashboard: '/dashboard',
  dashboardPath: (path: dashboardItemsType): string => `/dashboard/${path}`,
};
