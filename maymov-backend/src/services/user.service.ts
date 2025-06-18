import { Types } from 'mongoose';
import httpStatus from 'http-status';

import ApiError from '../utils/apierror';
import { User, IUser } from '../models';
import userCache from '../cache/repository/user.cache';
import logger from '../utils/logger';

/**
 * Get user by id
 * @param {Types.ObjectId} id
 * @returns {Promise<User>}
 */
export const getOne = async (id: Types.ObjectId): Promise<IUser> => {
  const cachedUser = await userCache.getCachedUser(id);
  if (cachedUser) {
    logger.debug('User cache hit', { userId: id });
    return cachedUser;
  }

  const user = await User.findById(id).lean();
  if (user) {
    await userCache.cacheUser(user);
    logger.debug('User cached', { userId: id });
  }
  return user;
};

/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User>}
 */
export const getByEmail = async (email: string): Promise<IUser> => {
  const cachedUser = await userCache.getCachedUserByEmail(email);
  if (cachedUser) {
    logger.debug('User cache hit by email', { email });
    return cachedUser;
  }

  return User.findOne({ email }).lean();
};

export const getByAddress = (address: string): Promise<IUser> => {
  return User.findOne({ address }).lean();
};

export const searchUsersByName = (
  keyword: string,
  page: number,
  perPage: number
): Promise<IUser[]> => {
  return User.find({ userName: { $regex: keyword, $options: 'i' } })
    .limit(perPage)
    .skip(page * perPage);
};

/**
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<User>}
 */

export const create = async (userBody: IUser): Promise<IUser> => {
  if (await User.isEmailTaken(userBody.email)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  } else if (await User.isUsernameTaken(userBody.username)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'username already taken');
  }
  const usr = await User.create(userBody);
  return usr.toObject();
};

/**
 * Update user by id
 * @param {Types.ObjectId} _id
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
export const updateOne = async (
  _id: Types.ObjectId,
  updateBody: IUser
): Promise<IUser> => {
  const user = await User.findByIdAndUpdate(_id, updateBody, { new: true }).lean();
  if (user) {
    // Invalidate and update cache
    await userCache.invalidateUserCache(user);
    await userCache.cacheUser(user);
    logger.debug('User cache updated', { userId: _id });
  }
  return user;
};

/**
 * Delete user by id
 * @param {Types.ObjectId} _id
 * @returns {Promise<string>}
 */
export const deleteOne = async (_id: Types.ObjectId): Promise<string> => {
  const user = await getOne(_id);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  await User.deleteOne({ _id });
  // Invalidate cache
  await userCache.invalidateUserCache(user);
  logger.debug('User cache invalidated', { userId: _id });
  return 'user deleted successfully';
};
