import mongoose, { Document, Model, Types } from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import { Pagination } from '../types';
import { toJSON, paginate } from './plugins';
import { joinDevices, status } from '../config/status';
import { getIndiatime } from '../utils/time';
import { getRandomDigit } from '../utils/library';

export interface IPlayer extends Document {
  username: string;
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  status: string;
  mobilenumber: string;
  isDelete: boolean;
  joinDevice: string;
  affiliateId: any;
  id: number;

  careof: string;
  district: string;
  dob: string;
  gender: string;
  house: string;
  landmark: string;
  locality: string;
  name: string;
  photo: string;
  pincode: string;
  postOffice: string;
  state: string;
  street: string;
  subDistrict: string;

  ifscCode: string;
  accountNumber: string;
  accountHolderName: string;

  createdAt: Date;
  updatedAt: Date;
  ftdTime: Date;
  ip: string;
  totalDue: number;
  totalPaid: number;
  isPasswordMatch: (password: string) => Promise<boolean>;
}

interface PlayerModel extends Model<IPlayer> {
  isEmailTaken: (email: string, excludeUserId?: string) => Promise<boolean>;
  isUsernameTaken: (
    username: string,
    excludeUserId?: string
  ) => Promise<boolean>;
  isMobilenumberTaken: (
    username: string,
    excludeUserId?: string
  ) => Promise<boolean>;

  paginate: (filter: object, options?: object) => Promise<Pagination<IPlayer>>;
}

const playerSchema = new mongoose.Schema<IPlayer, PlayerModel>({
  username: {
    type: String,
    required: true,
    trim: true
  },
  id: {
    type: Number,
    default: 0
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    validate(value: string): void {
      if (!validator.isEmail(value)) {
        throw new Error('Invalid email');
      }
    }
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 6,
    private: true // used by the toJSON plugin
  },
  firstname: {
    type: String,
    required: true,
    trim: true
  },
  lastname: {
    type: String,
    required: true,
    trim: true
  },
  mobilenumber: {
    type: String,
    // required: true,
    trim: true
  },
  status: {
    type: String,
    enum: status,
    default: status[0]
  },

  isDelete: {
    type: Boolean,
    default: false
  },
  joinDevice: {
    type: String,
    enum: joinDevices,
    default: joinDevices[0]
  },
  affiliateId: { type: Types.ObjectId, ref: 'users', required: true },

  careof: {
    type: String,
    default: ''
  },
  district: {
    type: String,
    default: ''
  },
  dob: {
    type: String,
    default: ''
  },
  gender: {
    type: String,
    default: ''
  },
  house: {
    type: String,
    default: ''
  },
  landmark: {
    type: String,
    default: ''
  },
  locality: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  photo: {
    type: String,
    default: ''
  },
  pincode: {
    type: String,
    default: ''
  },
  postOffice: {
    type: String,
    default: ''
  },
  state: {
    type: String,
    default: ''
  },
  street: {
    type: String,
    default: ''
  },
  subDistrict: {
    type: String,
    default: ''
  },

  ifscCode: {
    type: String,
    default: ''
  },
  accountNumber: {
    type: String,
    default: ''
  },
  accountHolderName: {
    type: String,
    default: ''
  },

  createdAt: {
    type: Date,
    required: false
  },
  updatedAt: {
    type: Date,
    required: false
  },
  ftdTime: {
    type: Date,
    required: false
  },
  ip: {
    type: String,
    default: ''
  },
  totalDue: {
    type: Number,
    default: 0
  },
  totalPaid: {
    type: Number,
    default: 0
  }
});

// add plugin that converts mongoose to json
playerSchema.plugin(toJSON);
playerSchema.plugin(paginate);
playerSchema.index({ username: 1, email: 1, mobilenumber: 1 });

playerSchema.statics.isEmailTaken = async function (
  email: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
  return !!user;
};

playerSchema.statics.isUsernameTaken = async function (
  username: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({ username, _id: { $ne: excludeUserId } });
  return !!user;
};

playerSchema.statics.isMobilenumberTaken = async function (
  mobilenumber: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({
    mobilenumber,
    _id: { $ne: excludeUserId }
  });
  return !!user;
};
playerSchema.methods.isPasswordMatch = async function (
  password: string
): Promise<boolean> {
  const user = this as IPlayer;
  return bcrypt.compare(password, user.password);
};

playerSchema.pre<IPlayer>('save', async function (next): Promise<void> {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  this.id = getRandomDigit();
  this.createdAt = getIndiatime();
  this.updatedAt = getIndiatime();
  next();
});

export const Player = mongoose.model<IPlayer, PlayerModel>(
  'players',
  playerSchema
);
