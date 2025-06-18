import express from 'express';
import {
  login,
  logout,
  getUser,
  refreshSession
} from '../../controllers/auth.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  login as loginValidation,
} from '../../validations/auth.validation';

const route = express.Router();

route.post('/login', validate(loginValidation), login);

route.post('/logout', verifyUser, logout);
route.get('/me', verifyUser, getUser);
route.post('/refresh', verifyUser, refreshSession);

export default route;
