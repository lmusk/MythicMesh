import { Document, model, Schema, Model } from 'mongoose';
import { paginate, toJSON } from './plugins';
import { Pagination } from 'index';

export interface IPlayerLoan extends Document {
  id: number;
  purpose: string;
  userId: Schema.Types.ObjectId;
  amount: number;
  interest: number;
  months: number;
  status: string;
  nextAt: Date;
  startedAt: Date;
}

interface PlayerLoanModel extends Model<IPlayerLoan> {
  paginate: (
    filter: object,
    options?: object
  ) => Promise<Pagination<IPlayerLoan>>;
}

const playerLoanSchema = new Schema<IPlayerLoan, PlayerLoanModel>(
  {
    id: {
      type: Number,
      required: true
    },
    purpose: {
      type: String,
      required: true
    },
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'players'
    },
    amount: {
      type: Number,
      required: true
    },
    interest: {
      type: Number,
      required: true
    },
    months: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      required: true,
      enum: ['due', 'active', 'closed'],
      default: 'active'
    },
    nextAt: {
      type: Date,
      required: true,
      default: Date.now
    },
    startedAt: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// add plugin that converts mongoose to json
playerLoanSchema.plugin(toJSON);
playerLoanSchema.plugin(paginate);

export const PlayerLoan = model<IPlayerLoan, PlayerLoanModel>(
  'playerloans',
  playerLoanSchema
);
