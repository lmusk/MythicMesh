import bcrypt from 'bcryptjs';
import validator from 'validator';
import mongoose, { Document, Model, Types } from 'mongoose';
import { Pagination } from 'index';
import { toJSON, paginate } from './plugins';
import { userStatus } from '../config/status';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  status: string;
  mobilenumber: string;
  isDelete: boolean;
  permissionId?: string;
  lastLoginAt?: Date;
  isPasswordMatch: (password: string) => Promise<boolean>;
}

interface UserModel extends Model<IUser> {
  isEmailTaken: (email: string, excludeUserId?: string) => Promise<boolean>;
  isUsernameTaken: (
    username: string,
    excludeUserId?: string
  ) => Promise<boolean>;
  isMobilenumberTaken: (
    username: string,
    excludeUserId?: string
  ) => Promise<boolean>;

  paginate: (filter: object, options?: object) => Promise<Pagination<IUser>>;
}

const userSchema = new mongoose.Schema<IUser, UserModel>({
  username: {
    type: String,
    required: true,
    trim: true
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
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: userStatus,
    default: userStatus.PENDING
  },
  isDelete: {
    type: Boolean,
    default: false
  },
  permissionId: {
    type: String,
    required: false
  },
  lastLoginAt: {
    type: Date,
    required: false
  }
}, {
  timestamps: true
});

// add plugin that converts mongoose to json
userSchema.plugin(toJSON);
userSchema.plugin(paginate);
userSchema.index({ email: 1 });
userSchema.index({ mobilenumber: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true });
userSchema.index({ username: 'text', firstname: 'text', lastname: 'text' });

userSchema.statics.isEmailTaken = async function (
  email: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
  return !!user;
};

userSchema.statics.isUsernameTaken = async function (
  username: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({ username, _id: { $ne: excludeUserId } });
  return !!user;
};

userSchema.statics.isMobilenumberTaken = async function (
  mobilenumber: string,
  excludeUserId?: string
): Promise<boolean> {
  const user = await this.findOne({
    mobilenumber,
    _id: { $ne: excludeUserId }
  });
  return !!user;
};
userSchema.methods.isPasswordMatch = async function (
  password: string
): Promise<boolean> {
  const user = this as IUser;
  return bcrypt.compare(password, user.password);
};

userSchema.pre<IUser>('save', async function (next): Promise<void> {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});

export const User = mongoose.model<IUser, UserModel>('users', userSchema);
