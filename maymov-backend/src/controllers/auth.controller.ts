import httpStatus from 'http-status';
import catchAsync from '../utils/catchasync';
import { CustomSession, Request, Response } from '../types';
import { generateAuthTokens, removeToken } from '../services/token.service';
import { getByEmail } from '../services/user.service';
import { sendError, sendSuccess } from '../utils';
import { IUser, User } from '../models';
import logger from '../utils/logger';
import { userStatus } from '../config/status';
import config from '../config/config';
import userCache from '../cache/repository/user.cache';
import { isSuperAdmin } from '../utils/library';

// Constants for session management
const DEFAULT_SESSION_TTL = 24 * 60 * 60 * 1000; // 24 hours
const EXTENDED_SESSION_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days
const MAX_LOGIN_ATTEMPTS = 5;

export const login = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password, keepSignedIn } = req.body;
    const isLockedOut = await userCache.isAccountLocked(email);
    if (isLockedOut) {
      logger.warn('Login attempt on locked account', { email, ip: req.ip });
      sendError({
        res,
        code: httpStatus.TOO_MANY_REQUESTS,
        message: 'Account temporarily locked due to multiple failed attempts. Please try again later.'
      });
      return;
    }
    let user = await userCache.getCachedUserByEmail(email) as IUser;
    if (!user) {
      user = await getByEmail(email) as IUser;
      if (user) {
        await userCache.cacheUser(user);
      }
    }

    if (!user || user.isDelete) {
      await userCache.incrementLoginAttempts(email);
      logger.warn('Login attempt failed: User not found or deleted', { 
        email, 
        ip: req.ip 
      });
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Invalid credentials'
      });
      return;
    }


    if (user.status !== userStatus.ACTIVE) {
      await userCache.incrementLoginAttempts(email);
      logger.warn('Login attempt failed: User not active', { 
        email, 
        status: user.status,
        ip: req.ip
      });
      sendError({
        res,
        code: httpStatus.FORBIDDEN,
        message: 'Account is not active. Please contact administrator.'
      });
      return;
    }

    if (user && typeof user.isPasswordMatch !== 'function') {
      user = new User(user);
    }

    const isPasswordMatch = await user.isPasswordMatch(password);
    if (!isPasswordMatch) {
      const attempts = await userCache.incrementLoginAttempts(email);
      
      if (attempts >= MAX_LOGIN_ATTEMPTS) {
        await userCache.setAccountLockout(email);
      }
      
      logger.warn('Login attempt failed: Invalid password', { 
        email, 
        attempts,
        ip: req.ip 
      });
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Invalid credentials'
      });
      return;
    }

    await userCache.clearLoginAttempts(email);

    user.lastLoginAt = new Date();
    await userCache.updateUserCache(user);

    const customSession = req.session as CustomSession;
    const sessionExpiry = keepSignedIn ? EXTENDED_SESSION_TTL : DEFAULT_SESSION_TTL;

    customSession.regenerate((err) => {
      if (err) {
        logger.error('Session regeneration failed', { 
          error: err, 
          userId: user._id,
          ip: req.ip 
        });
        sendError({
          res,
          code: httpStatus.INTERNAL_SERVER_ERROR,
          message: 'Session initialization failed'
        });
        return;
      }

      customSession.userId = user._id;
      customSession.user = {
        id: user._id,
        email: user.email,
        name: user.username,
      };

      customSession.cookie.maxAge = sessionExpiry;

      customSession.save((saveErr) => {
        if (saveErr) {
          logger.error('Session save failed', { 
            error: saveErr, 
            userId: user._id,
            ip: req.ip 
          });
          sendError({
            res,
            code: httpStatus.INTERNAL_SERVER_ERROR,
            message: 'Session save failed'
          });
          return;
        }

        res.cookie('sid', customSession.id, {
          httpOnly: true,
          secure: config.env === 'production',
          sameSite: 'strict',
          maxAge: sessionExpiry,
          path: '/'
        });

        logger.info('Admin logged in successfully', { 
          userId: user._id,
          email: user.email,
          keepSignedIn,
          ip: req.ip,
          userAgent: req.get('User-Agent')
        });

        sendSuccess({
          res,
          message: 'Login successful',
          data: {
            user: {
              id: customSession.user.id,
              email: customSession.user.email,
              name: customSession.user.name,
            }
          }
        });
      });
    });
  }
);

export const logout = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const customSession = req.session as CustomSession;
    
    if (customSession.userId) {
      // Log logout event
      logger.info('Admin logged out', { 
        userId: customSession.userId,
        email: customSession.user?.email,
        ip: req.ip 
      });

      // Clear user cache if needed
      try {
        await userCache.invalidateUserCache({ _id: customSession.userId } as IUser);
      } catch (error) {
        logger.warn('Failed to clear user cache on logout', { 
          userId: customSession.userId,
          error 
        });
      }
    }

    // Destroy session
    req.session.destroy((err) => {
      if (err) {
        logger.error('Session destruction failed', { 
          error: err,
          ip: req.ip 
        });
        sendError({
          res,
          code: httpStatus.INTERNAL_SERVER_ERROR,
          message: 'Logout failed'
        });
        return;
      }

      // Clear session cookie
      res.clearCookie('sid', {
        httpOnly: true,
        secure: config.env === 'production',
        sameSite: 'strict',
        path: '/'
      });

      sendSuccess({
        res,
        message: 'Logout successful'
      });
    });
  }
);

/**
 * Get Current Admin User
 * Enhanced with permission validation and caching
 */
export const getUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const customSession = req.session as CustomSession;

    if (!customSession.user) {
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Not authenticated'
      });
      return;
    }

    // Get fresh user data from cache/database
    let user = await userCache.getCachedUser(customSession.userId);
    
    if (!user) {
      user = await getByEmail(customSession.user.email) as IUser;
      if (user) {
        await userCache.cacheUser(user);
      }
    }

    // Validate user still exists and is active
    if (!user || user.isDelete || user.status !== userStatus.ACTIVE) {
      // Force logout if user is no longer valid
      req.session.destroy(() => {
        res.clearCookie('sid');
      });
      
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Session expired. Please login again.'
      });
      return;
    }

    // Check admin privileges
    if (!user.permissionId && !isSuperAdmin(user._id.toString())) {
      sendError({
        res,
        code: httpStatus.FORBIDDEN,
        message: 'Access denied. Admin privileges required.'
      });
      return;
    }

    sendSuccess({
      res,
      message: 'Profile retrieved successfully',
      data: { 
        user: {
          id: user._id,
          email: user.email,
          name: user.username,
          firstname: user.firstname,
          lastname: user.lastname,
          status: user.status,
          isSuperAdmin: isSuperAdmin(user._id.toString()),
          lastLoginAt: user.lastLoginAt
        }
      }
    });
  }
);

/**
 * Refresh Session
 * Allows extending session without re-authentication
 */
export const refreshSession = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const customSession = req.session as CustomSession;

    if (!customSession.user) {
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Not authenticated'
      });
      return;
    }

    // Validate user still exists
    const user = await getByEmail(customSession.user.email) as IUser;
    
    if (!user || user.isDelete || user.status !== userStatus.ACTIVE) {
      req.session.destroy(() => {
        res.clearCookie('sid');
      });
      
      sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Session expired. Please login again.'
      });
      return;
    }

    // Extend session
    const sessionExpiry = DEFAULT_SESSION_TTL;
    customSession.cookie.maxAge = sessionExpiry;

    customSession.save((err) => {
      if (err) {
        logger.error('Session refresh failed', { 
          error: err,
          userId: customSession.userId 
        });
        sendError({
          res,
          code: httpStatus.INTERNAL_SERVER_ERROR,
          message: 'Session refresh failed'
        });
        return;
      }

      // Update cookie
      res.cookie('sid', customSession.id, {
        httpOnly: true,
        secure: config.env === 'production',
        sameSite: 'strict',
        maxAge: sessionExpiry,
        path: '/'
      });

      sendSuccess({
        res,
        message: 'Session refreshed successfully'
      });
    });
  }
);
