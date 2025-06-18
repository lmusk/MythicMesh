import express from 'express';
import {
  createSidebar,
  deleteSidebar,
  getSidebars,
  getSidebarsByUser,
  orderUpdateSidebar,
  updateSidebar
} from '../../controllers/sidebarmanage.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  createSidebar as createSidebarValidation,
  updateSidebar as updateSidebarValidation,
  deleteSidebar as deleteSidebarValidation,
  orderUpdateSidebar as orderUpdateSidebarValidation
} from '../../validations/sidebarmanage.validation';

const route = express.Router();

route.get('/get', verifyUser, getSidebars);
route.get('/getbyuser', verifyUser, getSidebarsByUser);

route.post(
  '/create',
  [verifyUser, validate(createSidebarValidation)],
  createSidebar
);

route.post(
  '/update',
  [verifyUser, validate(updateSidebarValidation)],
  updateSidebar
);

route.post(
  '/delete',
  [verifyUser, validate(deleteSidebarValidation)],
  deleteSidebar
);

route.post(
  '/orderupdate',
  [verifyUser, validate(orderUpdateSidebarValidation)],
  orderUpdateSidebar
);

export default route;
