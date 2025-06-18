import { Document, model, Schema } from 'mongoose';
import { toJSON } from './plugins';

export interface IPlayerKYC extends Document {
  userId: Schema.Types.ObjectId;

  aadhaarFront: string;
  aadhaarBack: string;
  aadhaarNumber: string;
  captchaImg: string;
  merchantId: string;
  sessionId: string;

  kycStatus: boolean;

  panCode: string;
  panDetail: any;

  selfieImage: string;

  stgOneHitId: string;
  stgTwoHitId: string;
  cebilScore: number;
}

const playerKycSchema = new Schema<IPlayerKYC>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'players',
      required: true
    },
    aadhaarFront: {
      type: String,
      default: ''
    },
    aadhaarBack: {
      type: String,
      default: ''
    },
    aadhaarNumber: {
      type: String,
      default: ''
    },
    captchaImg: {
      type: String,
      default: ''
    },
    merchantId: {
      type: String,
      default: ''
    },
    sessionId: {
      type: String,
      default: ''
    },
    kycStatus: {
      type: Boolean,
      default: false
    },
    panCode: {
      type: String,
      default: ''
    },
    panDetail: {
      type: Object
    },
    selfieImage: {
      type: String,
      default: ''
    },
    stgOneHitId: {
      type: String,
      default: ''
    },
    stgTwoHitId: {
      type: String,
      default: ''
    },
    cebilScore: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// add plugin that converts mongoose to json
playerKycSchema.plugin(toJSON);

export const PlayerKYC = model<IPlayerKYC>('playerkycs', playerKycSchema);
