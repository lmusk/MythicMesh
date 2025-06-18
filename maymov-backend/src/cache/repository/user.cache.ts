import { Types } from 'mongoose';
import { UserCacheKeys, SecurityCacheKeys } from '../keys';
import { setJson, getJson, deleteKeys, increment, getTTL, setExpiration } from '../core';
import { IUser } from '../../models';
import config from '../../config/config';
import logger from '../../utils/logger';

const USER_CACHE_TTL = config.redis.userCacheTTL;
const USER_EMAIL_CACHE_TTL = config.redis.userEmailCacheTTL;
const LOGIN_ATTEMPT_TTL = config.redis.loginAttemptTTL;
const LOCKOUT_TTL = config.redis.lockoutTTL;

export async function cacheUser(user: IUser): Promise<void> {
  try {
    const userKey = UserCacheKeys.byId(user._id);
    const emailKey = UserCacheKeys.byEmail(user.email);
    
    const userExpireAt = new Date(Date.now() + USER_CACHE_TTL);
    const emailExpireAt = new Date(Date.now() + USER_EMAIL_CACHE_TTL);
    
    await setJson(userKey, user, userExpireAt);
    
    await setJson(emailKey, user._id.toString(), emailExpireAt);
    
    logger.info('User cached successfully', { 
      userId: user._id, 
      email: user.email,
      ttl: USER_CACHE_TTL 
    });
  } catch (error) {
    logger.error('Failed to cache user', { 
      userId: user._id, 
      email: user.email, 
      error 
    });
    throw error;
  }
}

export async function getCachedUser(id: string | Types.ObjectId): Promise<IUser | null> {
  try {
    const userKey = UserCacheKeys.byId(id.toString());
    const user = await getJson<IUser>(userKey);
    
    if (user) {
      logger.info('User cache hit by ID', { userId: id });
      return user;
    }
    
    logger.info('User cache miss by ID', { userId: id });
    return null;
  } catch (error) {
    logger.error('Failed to get cached user by ID', { userId: id, error });
    return null;
  }
}

export async function getCachedUserByEmail(email: string): Promise<IUser | null> {
  try {
    const emailKey = UserCacheKeys.byEmail(email);
    const userId = await getJson<string>(emailKey);
    if (!userId) {
      logger.info('User cache miss by email', { email });
      return null;
    }
    
    const user = await getCachedUser(userId);
    
    if (user) {
      logger.info('User cache hit by email', { email, userId });
    }
    
    return user;
  } catch (error) {
    logger.error('Failed to get cached user by email', { email, error });
    return null;
  }
}

export async function invalidateUserCache(user: IUser): Promise<void> {
  try {
    const userKey = UserCacheKeys.byId(user._id);
    const emailKey = UserCacheKeys.byEmail(user.email);
    const permissionsKey = UserCacheKeys.permissions(user._id.toString());
    
    await deleteKeys(userKey, emailKey, permissionsKey);
    
    logger.info('User cache invalidated', { 
      userId: user._id, 
      email: user.email 
    });
  } catch (error) {
    logger.error('Failed to invalidate user cache', { 
      userId: user._id, 
      email: user.email, 
      error 
    });
    throw error;
  }
}

export async function updateUserCache(user: IUser): Promise<void> {
  try {
    await invalidateUserCache(user);
    
    await cacheUser(user);
    
    logger.info('User cache updated', { 
      userId: user._id, 
      email: user.email 
    });
  } catch (error) {
    logger.error('Failed to update user cache', { 
      userId: user._id, 
      email: user.email, 
      error 
    });
    throw error;
  }
}

export async function cacheUserPermissions(userId: string, permissions: any): Promise<void> {
  try {
    const permissionsKey = UserCacheKeys.permissions(userId);
    const expireAt = new Date(Date.now() + USER_CACHE_TTL);
    
    await setJson(permissionsKey, permissions, expireAt);
    
    logger.info('User permissions cached', { userId });
  } catch (error) {
    logger.error('Failed to cache user permissions', { userId, error });
    throw error;
  }
}

export async function getCachedUserPermissions(userId: string): Promise<any | null> {
  try {
    const permissionsKey = UserCacheKeys.permissions(userId);
    return await getJson(permissionsKey);
  } catch (error) {
    logger.error('Failed to get cached user permissions', { userId, error });
    return null;
  }
}

export async function incrementLoginAttempts(email: string): Promise<number> {
  try {
    const attemptKey = SecurityCacheKeys.loginAttempts(email);
    const attempts = await increment(attemptKey);
    
    const expireAt = new Date(Date.now() + LOGIN_ATTEMPT_TTL);
    await setExpiration(attemptKey, expireAt);
    
    logger.info('Login attempts incremented', { email, attempts });
    return attempts;
  } catch (error) {
    logger.error('Failed to increment login attempts', { email, error });
    throw error;
  }
}

export async function getLoginAttempts(email: string): Promise<number> {
  try {
    const attemptKey = SecurityCacheKeys.loginAttempts(email);
    const attempts = await getJson<number>(attemptKey);
    return attempts || 0;
  } catch (error) {
    logger.error('Failed to get login attempts', { email, error });
    return 0;
  }
}

export async function clearLoginAttempts(email: string): Promise<void> {
  try {
    const attemptKey = SecurityCacheKeys.loginAttempts(email);
    const lockoutKey = SecurityCacheKeys.lockout(email);
    
    await deleteKeys(attemptKey, lockoutKey);
    
    logger.info('Login attempts cleared', { email });
  } catch (error) {
    logger.error('Failed to clear login attempts', { email, error });
    throw error;
  }
}

export async function setAccountLockout(email: string): Promise<void> {
  try {
    const lockoutKey = SecurityCacheKeys.lockout(email);
    const expireAt = new Date(Date.now() + LOCKOUT_TTL);
    
    await setJson(lockoutKey, { locked: true }, expireAt);
    
    logger.warn('Account locked', { email, ttl: LOCKOUT_TTL });
  } catch (error) {
    logger.error('Failed to set account lockout', { email, error });
    throw error;
  }
}

export async function isAccountLocked(email: string): Promise<boolean> {
  try {
    const lockoutKey = SecurityCacheKeys.lockout(email);
    const lockoutData = await getJson<{ locked: boolean }>(lockoutKey);
    return !!lockoutData?.locked;
  } catch (error) {
    logger.error('Failed to check account lockout', { email, error });
    return false;
  }
}

export async function getCacheStats(): Promise<{
  userCount: number;
  emailCount: number;
  permissionsCount: number;
  lockoutCount: number;
}> {
  try {
    const userPattern = UserCacheKeys.byId('*');
    const emailPattern = UserCacheKeys.byEmail('*');
    const permissionsPattern = UserCacheKeys.permissions('*');
    const lockoutPattern = UserCacheKeys.byEmail('lockout:*');
    
    // This would require implementing pattern-based counting
    // For now, return basic stats
    return {
      userCount: 0,
      emailCount: 0,
      permissionsCount: 0,
      lockoutCount: 0
    };
  } catch (error) {
    logger.error('Failed to get cache stats', { error });
    return {
      userCount: 0,
      emailCount: 0,
      permissionsCount: 0,
      lockoutCount: 0
    };
  }
}

export default {
  cacheUser,
  getCachedUser,
  getCachedUserByEmail,
  invalidateUserCache,
  updateUserCache,
  cacheUserPermissions,
  getCachedUserPermissions,
  incrementLoginAttempts,
  getLoginAttempts,
  clearLoginAttempts,
  setAccountLockout,
  isAccountLocked,
  getCacheStats
}; 