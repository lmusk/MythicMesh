import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';

import ApiError from '../utils/apierror';
import { isSuperAdmin } from '../utils/library';
import { PagenationProps, Pagination } from 'index';

import { User, IUser } from '../models';

export const getByPaginate = async (
  params: PagenationProps,
  user: IUser
): Promise<Partial<Pagination<IUser>>> => {
  let data: IUser[] = [];
  const recurse = async (email: string): Promise<IUser[]> => {
    const rows = await User.find({
      createdby: email,
      isDelete: false
    }).populate('permissionId');
    if (rows.length == 0) {
      return;
    } else {
      for (let i = 0; i < rows.length; i++) {
        data.push(rows[i]);
        await recurse(rows[i].email);
      }
    }
  };

  // if (isSuperAdmin(user.permissionId)) {
  return await User.paginate(
    { isDelete: false },
    {
      page: params.page,
      limit: params.pageSize,
      sortBy: 'order:asc',
      populate: 'permissionId'
    }
  );
  // } else {
  //   await recurse(user.email);
  //   data = data.slice(
  //     params.page * params.pageSize,
  //     (params.page + 1) * params.pageSize
  //   );
  //   return {
  //     totalCount: data.length,
  //     data
  //   };
  // }
};

export const create = async (params: IUser): Promise<IUser> => {
  if (await User.isEmailTaken(params.email)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  } else if (await User.isUsernameTaken(params.username)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'username already taken');
  } else if (await User.isMobilenumberTaken(params.mobilenumber)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'mobilenumber already taken');
  }
  return await User.create(params);
};

export const deleteOne = (params: Partial<IUser>): Promise<IUser> => {
  const newusername = `deleted:${Date.now()}user`;
  const newemail = `deleted:${Date.now()}@gmail`;
  const mobilenumber = `deleted:${Date.now()}mobile`;
  const status = `block`;
  const uprow = {
    isDelete: true,
    username: newusername,
    email: newemail,
    mobilenumber,
    status
  };
  return User.findByIdAndUpdate(params._id, uprow);
};

export const updateOne = (params: IUser): Promise<IUser> => {
  return User.findByIdAndUpdate(params._id, params);
};

export const resetPass = async (params: Partial<IUser>): Promise<IUser> => {
  if (!params.password) return;
  const hash = await bcrypt.hash(params.password, 8);
  return await User.findByIdAndUpdate(params._id, { password: hash });
};

export const getAdmin = async (user: IUser): Promise<IUser[]> => {
  const data = [];
  const recurse = async (email: string): Promise<IUser[]> => {
    const rows = await User.find({
      createdby: email,
      isDelete: false
    }).populate('permissionId');
    if (rows.length == 0) {
      return;
    } else {
      for (let i = 0; i < rows.length; i++) {
        data.push(rows[i]);
        await recurse(rows[i].email);
      }
    }
  };

  // if (isSuperAdmin(user.permissionId)) {
  return await User.find({ isDelete: false });
  // } else {
  //   await recurse(user.email);
  //   data.push(user);
  //   return data;
  // }
};
