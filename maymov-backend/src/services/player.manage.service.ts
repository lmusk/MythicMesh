import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import { superAdminId } from '../config';
import ApiError from '../utils/apierror';
import { objectId } from '../utils/library';
import { Player, IPlayer } from '../models';
import { PagenationProps, Pagination } from '../types';
import { Types } from 'mongoose';
import { sendError } from '../utils';
import { Response } from 'express';

export const getByPaginate = (
  params: PagenationProps
): Promise<Pagination<IPlayer>> => {
  return Player.paginate(
    { isDelete: false },
    {
      page: params.page,
      limit: params.pageSize,
      sortBy: 'order:asc',
      populate: 'affiliateId'
    }
  );
};

export const getByEmail = (email: string): Promise<IPlayer | null> => {
  return Player.findOne({
    $or: [
      {
        username: {
          $regex: new RegExp('^' + email.toLowerCase(), 'i')
        }
      },
      {
        email: {
          $regex: new RegExp('^' + email.toLowerCase(), 'i')
        }
      }
    ]
  });
};

export const getByMobile = (mobilenumber: string): Promise<IPlayer> => {
  return Player.findOne({ mobilenumber });
};

export const create = async (
  player: IPlayer,
  res: Response
): Promise<IPlayer | false> => {
  if (await Player.isEmailTaken(player.email)) {
    sendError({
      res,
      message: 'Email already taken',
      code: httpStatus.BAD_REQUEST
    });
    return false;
  } else if (await Player.isUsernameTaken(player.username)) {
    sendError({
      res,
      message: 'username already taken',
      code: httpStatus.BAD_REQUEST
    });
    return false;
  }
  // else if (await Player.isMobilenumberTaken(player.mobilenumber)) {
  //   throw new ApiError(httpStatus.BAD_REQUEST, "mobilenumber already taken");
  // }
  player.affiliateId = objectId(superAdminId);
  return await Player.create(player);
};

export const deleteOne = (userId: Types.ObjectId): Promise<IPlayer> => {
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
  return Player.findByIdAndUpdate(userId, uprow);
};

export const updateOne = (player: Partial<IPlayer>): Promise<IPlayer> => {
  return Player.findByIdAndUpdate(player._id, player, { new: true });
};

export const resetPass = async (player: Partial<IPlayer>): Promise<IPlayer> => {
  if (!player.password) return;
  const hash = await bcrypt.hash(player.password, 8);
  return await Player.findByIdAndUpdate(player._id, { password: hash });
};
