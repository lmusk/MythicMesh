import express from 'express';
import { init, initUsers } from '../../controllers/migrate.controller';
import { verifyMigrationPass } from '../../middlewares/auth';

const route = express.Router();

route.put('/init', verifyMigrationPass, init);
route.put('/initUsers', verifyMigrationPass, initUsers);

export default route;
