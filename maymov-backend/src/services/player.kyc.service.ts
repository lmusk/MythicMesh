import { PlayerKYC, IPlayerKYC } from '../models';
import { objectId } from '../utils/library';

export const createKyc = (
  userId: string,
  aadhaarFront: string,
  aadhaarBack: string,
  merchantId: string,
  aadhaarNumber: string
): Promise<IPlayerKYC> => {
  return PlayerKYC.findOneAndUpdate(
    { userId: objectId(userId) },
    {
      userId: objectId(userId),
      aadhaarFront,
      aadhaarBack,
      aadhaarNumber,
      merchantId
    },
    { upsert: true, new: true }
  );
};

export const updateKycInfoByUserId = (
  userId: string,
  data: any
): Promise<IPlayerKYC> => {
  return PlayerKYC.findOneAndUpdate(
    { userId: objectId(userId) },
    { userId: objectId(userId), ...data },
    { new: true, upsert: true }
  );
};

export const getKycInfoByUserId = (userId: string): Promise<IPlayerKYC> => {
  return PlayerKYC.findOne({ userId });
};
