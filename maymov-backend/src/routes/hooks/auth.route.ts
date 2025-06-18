import express from 'express';
import { callbackOtp } from '../../controllers/player.auth.controller';

const route = express.Router();

route.post('/otpsuccess', callbackOtp);

export default route;
