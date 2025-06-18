import multer from 'multer';
import express from 'express';
import {
  indianOCR,
  verifyCaptcha,
  verifyFaceMatch,
  verifyOtp,
  verifyPanCode
} from '../../controllers/player.kyc.controller';
import validate from '../../middlewares/validate';
import { storage } from '../../middlewares/upload';
import {
  indianOcr as indianOcrValidation,
  verifyCaptcha as verifyCaptchaValidation,
  verifyOtp as verifyOtpValidation,
  verifyPanCode as verifyPanCodeValidation,
  verifyFaceMatch as verifyFaceMatchValidation
} from '../../validations/playerkyc.validation';
import { verifyPlayer } from '../../middlewares/auth';

const route = express.Router();

route.post(
  '/ocr',
  verifyPlayer,
  multer({ storage }).any(),
  validate(indianOcrValidation),
  indianOCR
);
route.post(
  '/verifyCaptcha',
  verifyPlayer,
  validate(verifyCaptchaValidation),
  verifyCaptcha
);
route.post(
  '/verifyOtp',
  verifyPlayer,
  validate(verifyOtpValidation),
  verifyOtp
);
route.post(
  '/verifyPanCode',
  verifyPlayer,
  validate(verifyPanCodeValidation),
  verifyPanCode
);
route.post(
  '/verifyFaceMatch',
  verifyPlayer,
  multer({ storage }).any(),
  validate(verifyFaceMatchValidation),
  verifyFaceMatch
);

export default route;
