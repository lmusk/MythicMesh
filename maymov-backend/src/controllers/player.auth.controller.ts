import bcrypt, { hash } from 'bcryptjs';
import httpStatus from 'http-status';
import randomstring from 'randomstring';
import config from '../config/config';
import { tokenTypes } from '../config/tokens';
import apiCalls from '../utils/apicalls';
import catchAsync from '../utils/catchasync';
import { socketClient } from '../utils/socketclient';
import { IPlayer } from '../models';
import { NextFunction, Request, Response } from '../types';
import {
  create,
  getByEmail,
  getByMobile,
  updateOne
} from '../services/player.manage.service';
import {
  generateAuthTokens,
  removeToken,
  verifyToken
} from '../services/player.token.service';
import {
  blackListOtp,
  checkOtp,
  getOtpByMessageId,
  saveOtp
} from '../services/smsotp.service';
import { sendError, sendSuccess } from '../utils';

export const register = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const user = await create(req.body, res);
    if (!user) return;
    const token = await generateAuthTokens(user);
    sendSuccess({
      res,
      message: 'user created successfully',
      data: {
        user,
        token: { accessToken: token }
      }
    });
  }
);

export const login = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    const user = await getByEmail(email);
    if (!user) {
      sendError({
        res,
        message: 'Email not found',
        code: httpStatus.UNAUTHORIZED
      });
      return;
    }

    const isPasswordMatch = await user.isPasswordMatch(password);
    if (!isPasswordMatch) {
      sendError({
        res,
        message: 'Invalid credentials',
        code: httpStatus.UNAUTHORIZED
      });
      return;
    }

    const token = await generateAuthTokens(user);
    sendSuccess({
      res,
      message: 'login successful',
      data: {
        user,
        token: { accessToken: token }
      }
    });
  }
);

export const forgotPassword = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { mobilenumber } = req.body;
    const otpCode = randomstring.generate({
      length: 4,
      charset: 'numeric'
    });
    console.log('otpCode, mobilenumber', otpCode, mobilenumber);
    const data = {
      to: mobilenumber,
      type: 'OTP',
      sender: process.env.KALEYRA_SENDER_ID,
      body: `OTP for your ${otpCode}. This OTP is valid for ${config.jwt.verifyOtpExpirationMinutes} mins only. Do not share it with anyone. JUBILEE HILLS BANK`,
      template_id: process.env.KALEYRA_TEMPLATE_ID,
      callback:
        '{"url":"https://webhook.site/c2514744-ea80-41a5-a1c5-7a8368aeb072","method":"POST","header":{"x-api-key":"qwxxxxxxxxxxxxxxxxdv","x-randoem-id":"23xxxxey"},"retry":{"count":"3","interval":["10","10","10"]}}'
    };

    apiCalls.kaleyraSMSAxios
      .post('/messages', data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
      .then(async (response): Promise<void> => {
        const result = await saveOtp(
          Number(otpCode),
          mobilenumber,
          response.data.data[0].message_id
        );
        if (result) {
          sendSuccess({ res });
          return;
        } else {
          sendError({ res, message: 'Failed' });
          return;
        }
      })
      .catch((error) => {
        if (error.response) {
          sendError({
            res,
            code: error.response.status,
            data: error.response.data
          });
        }
        next(error);
      });
  }
);

export const logout = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const user = req.user as IPlayer;
    if (!user) return;
    await removeToken(user);
    sendSuccess({ res, message: 'logout successful' });
  }
);

export const getUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    sendSuccess({ res, data: req.user });
  }
);

export const checkAuth = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const token = req.headers.authorization as string;
    const session = await verifyToken(token, tokenTypes.access);
    if (session) {
      sendSuccess({ res, data: true });
    } else {
      sendSuccess({ res, data: false });
    }
  }
);

export const sendOtp = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { mobilenumber } = req.body;
    const otpCode = randomstring.generate({
      length: 4,
      charset: 'numeric'
    });
    const user = await getByMobile(mobilenumber);
    if (user) {
      sendError({
        res,
        message: 'The number is already in use'
      });
      return;
    }
    console.log('otpCode, mobilenumber', otpCode, mobilenumber);
    const data = {
      to: mobilenumber,
      type: 'OTP',
      sender: process.env.KALEYRA_SENDER_ID,
      body: `OTP for your ${otpCode}. This OTP is valid for ${config.jwt.verifyOtpExpirationMinutes} mins only. Do not share it with anyone. JUBILEE HILLS BANK`,
      template_id: process.env.KALEYRA_TEMPLATE_ID,
      callback:
        '{"url":"https://webhook.site/c2514744-ea80-41a5-a1c5-7a8368aeb072","method":"POST","header":{"x-api-key":"qwxxxxxxxxxxxxxxxxdv","x-randoem-id":"23xxxxey"},"retry":{"count":"3","interval":["10","10","10"]}}'
    };

    apiCalls.kaleyraSMSAxios
      .post('/messages', data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
      .then(async (response): Promise<void> => {
        const result = await saveOtp(
          Number(otpCode),
          mobilenumber,
          response.data.data[0].message_id
        );
        if (result) {
          sendSuccess({ res });
          return;
        } else {
          sendError({ res, message: 'Failed' });
          return;
        }
      })
      .catch((error) => {
        if (error.response) {
          sendError({
            res,
            code: error.response.status,
            data: error.response.data
          });
        }
        next(error);
      });
  }
);

export const callbackOtp = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const smsResult = req.body;
    const otp = await getOtpByMessageId(smsResult.message_id);
    if (!otp) return;
    if (smsResult.status === 'Delivered') {
      socketClient.emit('otpupdate', true, otp.mobilenumber);
    } else {
      socketClient.emit('otpupdate', false, otp.mobilenumber);
      await blackListOtp(otp.mobilenumber);
    }
    sendSuccess({ res });
    return;
  }
);

export const verifyOtp = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { otpCode, mobilenumber, userId } = req.body;

    const result = await checkOtp(otpCode, mobilenumber);
    if (result) {
      await updateOne({ _id: userId, mobilenumber });
      sendSuccess({ res, message: 'The OTP has been verified' });
      return;
    } else {
      sendError({
        res,
        message: 'The OTP code is invaild',
        code: httpStatus.BAD_REQUEST
      });
      return;
    }
  }
);

export const verifyOtpForgotPassword = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { otpCode, mobilenumber } = req.body;

    const result = await checkOtp(otpCode, mobilenumber);
    if (!result) {
      sendError({
        res,
        message: 'The OTP code is invaild',
        code: httpStatus.BAD_REQUEST
      });
      return;
    }
    const exists = await getByMobile(mobilenumber);
    if (!exists) {
      sendError({
        res,
        message: 'Invalid Moblie number',
        code: httpStatus.BAD_REQUEST
      });
      return;
    }
    sendSuccess({
      res,
      message: 'The OTP has been verified',
      data: exists._id
    });
  }
);

export const updateProfile = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    if (req.files && req.files.length) {
      req.body.photo = process.env.DOMAIN_URL + req.files[0].filename;
    }
    const result = await updateOne({ _id: req.user._id, ...req.body });
    sendSuccess({ res, data: result });
  }
);

export const resetPassword = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { userId, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 8);
    const result = await updateOne({
      _id: userId,
      password: hashPassword
    });
    sendSuccess({ res, data: result });
  }
);
