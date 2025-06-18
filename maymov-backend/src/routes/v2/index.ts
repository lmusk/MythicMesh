import express from 'express';
import config from '../../config/config';
import authRoute from './auth.route';
import playerauthRoute from './player.auth.route';
import playerkycRoute from './player.kyc.route';
import playerloanRoute from './player.loan.route';
import playermanageRoute from './player.manage.route';

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute
  },
  {
    path: '/playerauth',
    route: playerauthRoute
  },
  {
    path: '/playerkyc',
    route: playerkycRoute
  },
  {
    path: '/playerloan',
    route: playerloanRoute
  },
  {
    path: '/playermanage',
    route: playermanageRoute
  },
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
