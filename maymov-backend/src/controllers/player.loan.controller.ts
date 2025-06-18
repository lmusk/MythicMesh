import fs, { createWriteStream } from 'fs';
import { parseString } from 'xml2js';
import axios from 'axios';
import moment from 'moment';
import apiCalls from '../utils/apicalls';
import { getRandomDigit, objectId } from '../utils/library';
import catchAsync from '../utils/catchasync';
import { sendError, sendSuccess } from '../utils';
import { NextFunction, Request, Response } from '../types';
import {
  getKycInfoByUserId,
  updateKycInfoByUserId
} from '../services/player.kyc.service';
import {
  create,
  deleteOne,
  getByPlayer,
  getOne,
  getPagination,
  updateOne
} from '../services/player.loan.service';
import { DIR } from '../conf';

export const createForm = async ({
  email,
  mobile,
  name,
  ifscCode,
  accountHolderName,
  accountNumber,
  refNumber1,
  refNumber2,
  amount,
  activationDate
}: any) => {
  apiCalls.digiApiAxios
    .post('/v3/client/mandate/create_form', {
      auth_mode: 'physical',
      mandate_type: 'create',
      notify_customer: true,
      customer_identifier: email,
      corporate_config_id: process.env.DIGI_CORPORATE_CONFIG_ID,
      mandate_data: {
        customer_account_number: accountNumber,
        customer_mobile: mobile,
        customer_email: email,
        customer_name: name,
        customer_ref_number: refNumber1,
        scheme_ref_number: refNumber2,
        destination_bank_id: ifscCode,
        destination_bank_name: accountHolderName,
        maximum_amount: amount,
        customer_account_type: 'savings',
        first_collection_date: activationDate,
        frequency: 'Monthly',
        instrument_type: 'debit',
        is_recurring: true,
        management_category: 'L001'
      }
    })
    .then(({ data }) => {
      console.log('data', data);
    })
    .catch((error) => {
      console.log('error', error);
    });
};

export const generateFile = async (mandateId: string) => {
  const writer = createWriteStream(`${DIR}/client/upload/${Date.now()}.pdf`);
  apiCalls.digiApiAxios
    .post(
      `/v3/client/mandate/${mandateId}/generate_file`,
      {},
      { responseType: 'stream' }
    )
    .then((response) => {
      return new Promise((resolve, reject) => {
        response.data.pipe(writer);
        let error: any = null;
        writer.on('error', (err) => {
          error = err;
          writer.close();
          reject(err);
        });
        writer.on('close', () => {
          if (!error) {
            resolve(true);
          }
        });
      });
    })
    .catch((error) => {
      console.log('error', error);
    });
};

export const submitSignedManadate = async (id: string) => {
  fs.readFile(`${DIR}/client/upload/1702658234234.jpeg`, function (err, data) {
    if (!err) {
      apiCalls.digiApiAxios
        .post(
          `/v3/client/mandate/submit_signed_mandate`,
          { request: { id }, file: data },
          { headers: { 'Content-Type': 'multipart/form-data' } }
        )
        .then(({ data }) => {
          console.log('data', data);
        })
        .catch((error) => {
          console.log('error', error.response.data);
        });
    } else {
      console.log(err);
    }
  });
};

export const shareManadate = async ({
  mandateId,
  email
}: {
  mandateId: string;
  email: string;
}) => {
  apiCalls.digiApiAxios
    .post(`/v3/client/mandate/share`, {
      mandate_id: mandateId,
      partner_entity_email: email
    })
    .then(({ data }) => {
      console.log('data', data);
    })
    .catch((error) => {
      console.log('error', error.response.data);
    });
};

export const getManadate = async (mandateId: string) => {
  apiCalls.digiApiAxios
    .get(`/v3/client/mandate/${mandateId}`)
    .then(({ data }) => {
      console.log('data', data);
    })
    .catch((error) => {
      console.log('error', error.response.data);
    });
};

export const registerManaDate = ({
  umrn,
  amount,
  settlementDate,
  corporateAccountNumber,
  destinationBankId,
  customerAccountNumber,
  customerName
}: {
  umrn: string;
  amount: string;
  settlementDate: string;
  corporateAccountNumber: string;
  destinationBankId: string;
  customerAccountNumber: string;
  customerName: string;
}) => {
  apiCalls.digiApiAxios
    .post(`/v3/client/nach_debit/scheduled/register`, {
      umrn,
      amount,
      settlement_date: settlementDate,
      corporate_account_number: corporateAccountNumber,
      corporate_config_id: process.env.DIGI_CORPORATE_CONFIG_ID,
      destination_bank_id: destinationBankId,
      customer_account_number: customerAccountNumber,
      customer_name: customerName,
      frequency: 'monthly'
    })
    .then(({ data }) => {
      console.log('data', data);
    })
    .catch((error) => {
      console.log('error', error.response.data);
    });
};

export const verifyBank = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { accountNumber, ifscCode, accountHolderName } = req.body;
    apiCalls.digiApiAxios
      .post('/client/verify/bank_account', {
        beneficiary_account_no: accountNumber,
        beneficiary_ifsc: ifscCode,
        beneficiary_name: accountHolderName
      })
      .then((result) => {
        console.log('res', result.data);
        sendSuccess({ res, data: result.data });
        apiCalls.digiApiAxios
          .post('/v3/client/kyc/fuzzy_match', {
            context: 'Address',
            source: {
              text: 'Vattappilly house, chettupuzha po, thrissur, 680612'
            },
            target: {
              text: 'Vattapily house, manakkodi po, thrissur, kerala, 680612'
            },
            confidence: 75
          })
          .then((fuzzyResult) => {
            console.log('fuzzyResult', fuzzyResult.data);
          })
          .catch((fuzzyError) => {
            if (fuzzyError.response) {
              console.log('fuzzyError', fuzzyError.response.data);
            }
          });
      })
      .catch((error) => {
        if (error.response) {
          console.log('error', error.response.data);
          sendError({ res, message: error.response.data.message });
        }
      });
  }
);

export const generateCebilOtp = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { userId } = req.body;
    console.log('generateCebilOtp userId', userId);
    const accessToken = await apiCalls.setExperianAccessToken();
    console.log('1====================================');
    console.log('accessToken', accessToken);
    console.log('1====================================');
    if (!accessToken) {
      sendError({ res });
      return;
    }

    const kycData = await getKycInfoByUserId(userId);
    if (!kycData) {
      sendError({ res });
      return;
    }

    const data = {
      clientName: 'INFIMONEY_EM',
      allowInput: '1',
      allowEdit: '1',
      allowCaptcha: '1',
      allowConsent: '1',
      allowEmailVerify: '1',
      allowVoucher: '1',
      voucherCode: 'Infi_MoneyhRLPP',
      reason: 'Find out my credit score',
      noValidationByPass: '0',
      emailConditionalByPass: '1',
      // firstName: 'Suman',
      // surName: 'Gandham',
      // mobileNo: '6304085530',
      // email: 'suman@infy.money',
      // pan: 'SERPG5678U',
      firstName: kycData.panDetail.firstName,
      surName: kycData.panDetail.lastName,
      mobileNo: kycData.panDetail.phone,
      email: kycData.panDetail.email,
      pan: kycData.panCode
    };
    if (kycData.panCode === 'ALXPD9371P') {
      data.firstName = 'Suman';
      data.surName = 'Gandham';
      data.mobileNo = '6304085530';
      data.email = 'suman@infy.money';
      data.pan = 'SERPG5678U';
    }
    console.log('2====================================');
    console.log('data', data);
    console.log('2====================================');
    axios
      .post(
        `${process.env.EXPERIAN_END_POINT}/ecs/ecv-api/v1/register-enhanced-match-mobile-otp`,
        data,
        {
          maxBodyLength: Infinity,
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      )
      .then((response) => {
        console.log('3====================================');
        console.log('response1', response.data);
        console.log('3====================================');
        if (response.data.errorString) {
          return sendError({
            res,
            message: 'Something went wrong, please try again'
          });
        }

        const generateData = {
          // mobileNo: '6304085530',
          stgOneHitId: response.data.stgOneHitId,
          stgTwoHitId: response.data.stgTwoHitId,
          mobileNo: kycData.panDetail.phone,
          type: 'CUSTOM'
        };

        if (kycData.panCode === 'ALXPD9371P') {
          generateData.mobileNo = '6304085530';
        }
        console.log('generateData', generateData);
        axios
          .post(
            `${process.env.EXPERIAN_END_POINT}/ecs/ecv-api/v1/generate-mobile-otp`,
            generateData,
            {
              maxBodyLength: Infinity,
              headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/x-www-form-urlencoded'
              }
            }
          )
          .then(async (response1) => {
            console.log('4====================================');
            console.log('response2', response1.data);
            console.log('4====================================');
            if (
              response1.data.errorString ||
              response1.data.otpGenerationStatus !== '1'
            ) {
              return sendError({
                res,
                message: 'Something went wrong, please try again'
              });
            }

            const result = await updateKycInfoByUserId(userId, {
              stgOneHitId: response1.data.stgOneHitId,
              stgTwoHitId: response1.data.stgTwoHitId
            });
            if (!result) {
              return sendError({
                res,
                message: 'Something went wrong, please try again'
              });
            }
            return sendSuccess({ res });
          })
          .catch((error) => {
            console.log('5====================================');
            console.log(
              'generate-mobile-otp error',
              JSON.stringify(error.response.data)
            );
            console.log('5====================================');
            if (error.response) {
              return sendError({
                res,
                message: 'Something went wrong, please try again'
              });
            }
            next(error);
          });
      })
      .catch((error) => {
        console.log('6====================================');
        console.log(
          'register-enhanced-match-mobile-otp error',
          JSON.stringify(error.response.data)
        );
        console.log('6====================================');
        if (error.response) {
          return sendError({
            res,
            message: 'Something went wrong, please try again'
          });
        }
        next(error);
      });
  }
);

export const validateCebilOtp = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { userId, otpCode } = req.body;

    const accessToken = await apiCalls.setExperianAccessToken();
    console.log('1====================================');
    console.log('accessToken', accessToken);
    console.log('1====================================');
    if (!accessToken) {
      sendError({ res });
      return;
    }

    const kycData = await getKycInfoByUserId(userId);
    if (!kycData) {
      return sendError({ res });
    }

    const data = {
      stgOneHitId: kycData.stgOneHitId,
      stgTwoHitId: kycData.stgTwoHitId,
      otp: otpCode,
      mobileNo: kycData.panDetail.phone,
      // mobileNo: '6304085530',
      type: 'CUSTOM'
    };

    if (kycData.panCode === 'ALXPD9371P') {
      data.mobileNo = '6304085530';
    }
    axios
      .post(
        `${process.env.EXPERIAN_END_POINT}/ecs/ecv-api/v1/validate-mobile-otp`,
        data,
        {
          maxBodyLength: Infinity,
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      )
      .then((response) => {
        console.log('response.data', Object.keys(response.data));
        if (response.data?.errorString) {
          return sendError({
            res,
            message: response.data?.errorString
          });
        }
        let xmlString = response.data.showHtmlReportForCreditReport
          .split('&lt;')
          .join('<');
        xmlString = xmlString.split('&gt;').join('>');
        parseString(xmlString, async (err, resultJson) => {
          if (err) {
            return sendError({ res });
          }
          const cebilScore =
            resultJson['INProfileResponse']['SCORE'][0]['BureauScore'][0];
          console.log('cebilScore', cebilScore);
          const result = await updateKycInfoByUserId(userId, { cebilScore });
          if (!result) {
            return sendError({ res });
          }
          return sendSuccess({ res, data: { score: cebilScore } });
        });
      })
      .catch((error) => {
        console.log('error==================');
        console.log('error', JSON.stringify(error.response.data));
        console.log('error==================');
        if (error.response) {
          return sendError({
            res,
            message: 'Something went wrong, please try again'
          });
        }
        next(error);
      });
  }
);

export const getCebilScoreByUserId = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const data = await getKycInfoByUserId(req.user._id);
    if (!data) {
      sendError({ res, message: "Cebil score doesn't exists" });
      return;
    }
    sendSuccess({ res, data: { score: data.cebilScore } });
  }
);

export const getLoanByUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await getByPlayer(req.user._id);
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);

export const getLoan = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await getOne(objectId(req.params.id));
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);

export const getLoans = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await getPagination(req.body);
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);

export const createLoan = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { purpose, amount, months, interest } = req.body;
      const data = await create({
        id: getRandomDigit(),
        userId: req.user._id,
        purpose,
        months,
        interest,
        amount,
        nextAt: new Date(moment().add(1, 'month').toISOString())
      });
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);

export const updateLoan = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await updateOne(objectId(req.params.id as string), req.body);
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);

export const deleteLoan = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await deleteOne(objectId(req.params.id as string));
      sendSuccess({ res, data });
    } catch (error) {
      sendError({ res });
    }
  }
);
