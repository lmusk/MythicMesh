import express from 'express';
import {
  sendmsg,
  getmsg
} from '../../controllers/chatgpt.controller';
import { verifyUser } from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import {
  sendmsg as sendmsgValidation,
} from '../../validations/chatgpt.validation';

const route = express.Router();

// route.post('/sendmsg',validate(sendmsgValidation), sendmsg)
route.post('/sendmsg',validate(sendmsgValidation), verifyUser, sendmsg)
route.post('/getmsg',verifyUser, getmsg)

export default route;
