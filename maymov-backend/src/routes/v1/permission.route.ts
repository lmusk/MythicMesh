import express from 'express';
import {
  getPermissions,
  createPermission,
  updatePermission,
  deletePermission,
  orderUpdatePermission,
  getAllPermissions
} from '../../controllers/permission.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  getPermission as getPermissionValidation,
  createPermission as createPermissionValidation,
  deletePermission as deletePermissionValidation,
  updatePermission as updatePermissionValidation,
  orderUpdatePermission as orderUpdatePermissionValidation
} from '../../validations/permission.validation';
const route = express.Router();

route.post(
  '/get',
  [verifyUser, validate(getPermissionValidation)],
  getPermissions
);

route.get('/allget', verifyUser, getAllPermissions);
route.post(
  '/create',
  [verifyUser, validate(createPermissionValidation)],
  createPermission
);
route.post(
  '/delete',
  [verifyUser, validate(deletePermissionValidation)],
  deletePermission
);
route.post(
  '/update',
  [verifyUser, validate(updatePermissionValidation)],
  updatePermission
);
route.post(
  '/orderupdate',
  [verifyUser, validate(orderUpdatePermissionValidation)],
  orderUpdatePermission
);
export default route;
