import express from 'express';
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  reset
} from '../../controllers/usermanage.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  getUsers as getUsersValidation,
  createUser as createUserValidation,
  updateUser as updateUserValidation,
  deleteUser as deleteUserValidation,
  resetUserPass as resetUserPassValidation
} from '../../validations/usermanage.validation';
const route = express.Router();

route.post('/get', [verifyUser, validate(getUsersValidation)], getUsers);
route.post(
  '/create',
  [verifyUser, validate(createUserValidation)],
  createUser
);
route.post(
  '/update',
  [verifyUser, validate(updateUserValidation)],
  updateUser
);
route.post(
  '/delete',
  [verifyUser, validate(deleteUserValidation)],
  deleteUser
);
route.post(
  '/resetpass',
  [verifyUser, validate(resetUserPassValidation)],
  reset
);

export default route;
