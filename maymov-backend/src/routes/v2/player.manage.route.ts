import express from 'express';
import {
  createPlayer,
  deletePlayer,
  getPlayers,
  getAdmins,
  updatePlayer,
  reset
} from '../../controllers/player.manage.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  getPlayers as getPlayersValidation,
  createPlayer as createPlayerValidation,
  updatePlayer as updatePlayerValidation,
  deletePlayer as deletePlayerValidation,
  resetPlayerPass as resetPlayerPassValidation
} from '../../validations/playermanage.validation';

const route = express.Router();

route.post('/get', [verifyUser, validate(getPlayersValidation)], getPlayers);
route.post(
  '/create',
  [verifyUser, validate(createPlayerValidation)],
  createPlayer
);
route.post(
  '/update',
  [verifyUser, validate(updatePlayerValidation)],
  updatePlayer
);
route.post(
  '/delete',
  [verifyUser, validate(deletePlayerValidation)],
  deletePlayer
);
route.post(
  '/ressetpass',
  [verifyUser, validate(resetPlayerPassValidation)],
  reset
);
route.get('/getadmins', verifyUser, getAdmins);

export default route;
