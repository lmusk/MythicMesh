import express from 'express';
import {
  createLoan,
  deleteLoan,
  generateCebilOtp,
  getCebilScoreByUserId,
  getLoan,
  getLoanByUser,
  getLoans,
  updateLoan,
  validateCebilOtp,
  verifyBank
} from '../../controllers/player.loan.controller';
import validate from '../../middlewares/validate';
import {
  createLoan as createLoanValidation,
  verifyBank as verifyBankValidation,
  generateCebilOtp as generateCebilOtpValidation,
  cebilOtp as cebilOtpValidation
} from '../../validations/playerloan.validation';
import { verifyPlayer, verifyUser } from '../../middlewares/auth';

const route = express.Router();

route.get('/byUser', verifyPlayer, getLoanByUser);
route.post('/', verifyPlayer, validate(createLoanValidation), createLoan);
route.post(
  '/verifyBank',
  verifyPlayer,
  validate(verifyBankValidation),
  verifyBank
);

route.post(
  '/generateCebilOtp',
  verifyPlayer,
  validate(generateCebilOtpValidation),
  generateCebilOtp
);
route.post(
  '/validateCebilOtp',
  verifyPlayer,
  validate(cebilOtpValidation),
  validateCebilOtp
);
route.post(
  '/getCebilScoreByUserId',
  verifyPlayer,
  validate(generateCebilOtpValidation),
  getCebilScoreByUserId
);

route.get('/:id', verifyUser, getLoan);
route.post('/list', verifyUser, getLoans);
route.put('/:id', verifyUser, updateLoan);
route.delete('/:id', verifyUser, deleteLoan);

export default route;
