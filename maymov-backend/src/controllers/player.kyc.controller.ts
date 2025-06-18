import fs from 'fs';
import path from 'path';
import httpStatus from 'http-status';
import { DIR } from '../conf';
import apiCalls from '../utils/apicalls';
import catchAsync from '../utils/catchasync';
import { objectId } from '../utils/library';
import { NextFunction, Request, Response } from '../types';
import {
  createKyc,
  getKycInfoByUserId,
  updateKycInfoByUserId
} from '../services/player.kyc.service';
import { updateOne } from '../services/player.manage.service';
import { generateCebilOtp } from './player.loan.controller';
import { sendError, sendSuccess } from '../utils';

export const indianOCR = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { userId } = req.body;
    let frontCard: string,
      backCard: string = '';
    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      if (file.fieldname === 'front') {
        frontCard = process.env.DOMAIN_URL + file.filename;
      } else if (file.fieldname === 'back') {
        backCard = process.env.DOMAIN_URL + file.filename;
      }
    }
    const orcData = {
      docType: 'aadhaar',
      front: 'https://cms.kasagames.com/front.jpeg',
      back: 'https://cms.kasagames.com/back.jpeg'
    };
    apiCalls.bureauApiAxios
      .post('/v1/suppliers/ocr', orcData, {
        headers: {
          Date: new Date().toString()
        }
      })
      .then(async (response) => {
        if (response.status === 200) {
          if (response.data.face.status) {
            sendError({
              res,
              message: response.data.face.message,
              code: httpStatus.BAD_REQUEST
            });
            return;
          }
          if (response.data.data.documentNumber.status !== '1') {
            sendError({
              res,
              message: 'We cannot recognize the Aadhaar number in image',
              code: httpStatus.BAD_REQUEST
            });
            return;
          }
          const result = await createKyc(
            userId,
            frontCard,
            backCard,
            response.data.merchantId,
            response.data.data.documentNumber.value
          );
          if (!result) {
            sendError({ res });
            return;
          }
          apiCalls.bureauApiAxios
            .post('/v2/services/generate-captcha')
            .then(async (resp) => {
              const update = await updateKycInfoByUserId(userId, {
                sessionId: resp.data.sessionId
              });
              if (!update) {
                sendError({ res });
                return;
              }
              return sendSuccess({
                res,
                data: { captcha: resp.data.encodedCaptcha }
              });
            })
            .catch((error) => {
              if (error.response) {
                return sendError({
                  res,
                  message: 'Something went wrong, please try again'
                });
              }
              next(error);
            });
        } else {
          return sendError({
            res,
            code: response.status,
            message: 'We cannot recognize your Aadhaar cards'
          });
        }
      })
      .catch((error) => {
        if (error.response) {
          return sendError({
            res,
            code: error.response.status,
            message: 'We cannot recognize your Aadhaar cards'
          });
        }
        next(error);
      });
  }
);

export const verifyCaptcha = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { userId, captchaCode } = req.body;
    const kycData = await getKycInfoByUserId(userId);
    if (!kycData) {
      sendError({ res, message: 'Invalid Request' });
      return;
    }

    const data = {
      sessionId: kycData.sessionId,
      uid: kycData.aadhaarNumber,
      captcha: captchaCode
    };

    apiCalls.bureauApiAxios
      .post('/v2/services/generate-otp', data)
      .then((response) => {
        console.log('verifyCaptcha response.data', response.data);
        if (!response.data.sessionActive) {
          return sendError({
            res,
            message: 'Session has been expired, please try again'
          });
        }
        if (!response.data.status) {
          return sendError({
            res,
            message: response.data.message
          });
        }
        return sendSuccess({ res });
      })
      .catch((error) => {
        if (error.response) {
          console.log('verifyCaptcha error.response', error.response);
          return sendError({
            res,
            message: 'Session has been expired, please try again'
          });
        }
        next(error);
      });
  }
);

export const verifyOtp = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { userId, otpCode } = req.body;
    const kycData = await getKycInfoByUserId(userId);
    if (!kycData) {
      sendError({ res, message: 'Invalid Request' });
      return;
    }

    const data = {
      sessionId: kycData.sessionId,
      otp: otpCode
    };

    apiCalls.bureauApiAxios
      .post('/v2/services/download-okyc', data)
      .then(async (response) => {
        if (response.data.status !== 'Success') {
          return sendError({ res, message: response.data.message });
        }
        console.log('verifyOtp response.data', response.data);
        const fileName = Date.now() + '.png';
        fs.writeFile(
          path.join(`${DIR}/client/upload/${fileName}`),
          response.data.photo,
          { encoding: 'base64' },
          async function (err) {
            if (err) {
              return sendError({ res });
            }

            const playerData = {
              _id: objectId(userId),
              careof: response.data.careof,
              district: response.data.district,
              dob: response.data.dob,
              gender: response.data.gender,
              house: response.data.house,
              landmark: response.data.landmark,
              locality: response.data.locality,
              name: response.data.name,
              photo: process.env.DOMAIN_URL + fileName,
              pincode: response.data.pincode,
              postOffice: response.data.postOffice,
              state: response.data.state,
              street: response.data.street,
              subDistrict: response.data.subDistrict
            };
            const player = await updateOne(playerData);
            if (!player) {
              return sendError({ res });
            }
            await updateKycInfoByUserId(userId, { kycStatus: true });
            return sendSuccess({ res, data: player });
          }
        );
      })
      .catch((error) => {
        if (error.response) {
          console.log('verifyOtp error.response', error.response);
          return sendError({
            res,
            message: 'Something went wrong, please try again later'
          });
        }
        next(error);
      });
  }
);

export const verifyPanCode = catchAsync(
  (req: Request, res: Response, next: NextFunction): void => {
    const { userId, panCode } = req.body;

    const data = {
      pan: panCode
    };
    console.log('verifyPanCode', data);
    apiCalls.bureauApiAxios
      .post('/v1/suppliers/pan-profile', data)
      .then(async (response) => {
        console.log('-----------------------------------');
        console.log('response.data', response.data);
        console.log('-----------------------------------');
        const result = await updateKycInfoByUserId(userId, {
          panCode,
          panDetail: response.data
        });
        console.log('result', result);
        if (result) {
          return generateCebilOtp(req, res, next);
        } else {
          return sendError({ res });
        }
      })
      .catch((error) => {
        if (error.response) {
          console.log('++++++++++++++++++++++++++++++++');
          console.log('error.response.data', error.response.data);
          console.log('++++++++++++++++++++++++++++++++');
          return sendError({
            res,
            message: error.response.data.error.message,
            code: error.response.status
          });
        }
        next(error);
      });
  }
);

export const verifyFaceMatch = catchAsync(
  (req: Request, res: Response, next: NextFunction): void => {
    const { userId } = req.body;
    const data = {
      image1: 'https://cms.kasagames.com/selfie2.png', // uploaded image
      image2: 'https://cms.kasagames.com/selfie.png' // image from government card
    };
    apiCalls.bureauApiAxios
      .post('/v2/services/face-match', data)
      .then(async (response) => {
        if (response.data.confidence < 90) {
          return sendError({
            res,
            message:
              'We cannot recognize your photo as well, please take your photo again',
            code: httpStatus.BAD_REQUEST
          });
        } else if (response.data.similarity < 90) {
          return sendError({
            res,
            message: 'Your photo is not matched with the photo from government',
            code: httpStatus.BAD_REQUEST
          });
        } else if (response.data.statusMessage === 'MULTIPLE_FACES_DETECTED') {
          return sendError({
            res,
            message:
              'Multiple faces are detected on image, please take your photo again',
            code: httpStatus.BAD_REQUEST
          });
        }
        const result = await updateKycInfoByUserId(userId, {
          selfieImage: process.env.DOMAIN_URL + req.files[0].filename
        });
        if (!result) {
          return sendError({ res });
        } else {
          return sendSuccess({ res });
        }
      })
      .catch((error) => {
        if (error.response) {
          return sendError({
            res,
            message: error.response.data.error.message,
            code: error.response.status
          });
        }
        next(error);
      });
  }
);
