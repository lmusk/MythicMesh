import express from 'express';
import config from '../../config/config';
import authRoute from './auth.route';
import permissionRoute from './permission.route';
import usermanageRoute from './usermanage.route';
import sidebarmanageRoute from './sidebarmanage.route';
import MigrateRoute from './migrate.route';
import chatgptRouter from './chatgpt.route';

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute
  },
  {
    path: '/permission',
    route: permissionRoute
  },
  {
    path: '/usermanage',
    route: usermanageRoute
  },
  {
    path: '/sidebarmanage',
    route: sidebarmanageRoute
  },
  {
    path: '/migrate',
    route: MigrateRoute
  },
  {
    path: '/chatgpt',
    route: chatgptRouter
  }
];

interface RouterList {
  path: string;
  route: any;
}

const devRoutes: RouterList[] = [];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

/* istanbul ignore next */
if (config.env === 'development') {
  devRoutes.forEach((route: RouterList) => {
    router.use(route.path, route.route);
  });
}

export default router;
