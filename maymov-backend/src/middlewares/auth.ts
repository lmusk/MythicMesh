import httpStatus from 'http-status';
import { tokenTypes } from '../config/tokens';
import { verifyToken as userVerifyToken } from '../services/token.service';
import { verifyToken as playerVerifyToken } from '../services/player.token.service';
import { CustomSession, NextFunction, Request, Response } from '../types';
import { sendError } from '../utils';
import config from '../config/config';
import logger from '../utils/logger';
import { getByEmail } from '../services/user.service';
import { userStatus } from '../config/status';
import { isSuperAdmin } from '../utils/library';

/**
 * Verify Admin User Middleware
 * Enhanced with admin privilege validation and session security
 */
export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const customSession = req.session as CustomSession;
    
    if (!customSession.userId || !customSession.user) {
      logger.warn('Unauthorized access attempt - no session', { 
        ip: req.ip,
        userAgent: req.get('User-Agent')
      });
      return sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Authentication required. Please login.'
      });
    }

    // Validate user still exists and is active
    const user = await getByEmail(customSession.user.email);
    
    if (!user || user.isDelete || user.status !== userStatus.ACTIVE) {
      logger.warn('Invalid session - user no longer valid', { 
        userId: customSession.userId,
        email: customSession.user.email,
        ip: req.ip
      });
      
      // Clear invalid session
      req.session.destroy(() => {
        res.clearCookie('sid');
      });
      
      return sendError({
        res,
        code: httpStatus.UNAUTHORIZED,
        message: 'Session expired. Please login again.'
      });
    }

    // Verify admin privileges
    if (!user.permissionId && !isSuperAdmin(user._id.toString())) {
      logger.warn('Non-admin access attempt', { 
        userId: user._id,
        email: user.email,
        ip: req.ip
      });
      return sendError({
        res,
        code: httpStatus.FORBIDDEN,
        message: 'Access denied. Admin privileges required.'
      });
    }

    // Add user info to request for downstream use
    req.user = {
      id: user._id,
      email: user.email,
      name: user.username,
      permissionId: user.permissionId,
      isSuperAdmin: isSuperAdmin(user._id.toString())
    };

    next();
  } catch (error) {
    logger.error('Auth middleware error', { 
      error,
      ip: req.ip,
      stack: error instanceof Error ? error.stack : undefined
    });
    return sendError({
      res,
      code: httpStatus.INTERNAL_SERVER_ERROR,
      message: 'Authentication verification failed'
    });
  }
};

/**
 * Verify Super Admin Middleware
 * Additional middleware for super admin only routes
 */
export const verifySuperAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // First verify user is authenticated
    await verifyUser(req, res, async () => {
      if (!req.user?.isSuperAdmin) {
        logger.warn('Super admin access denied', { 
          userId: req.user?.id,
          email: req.user?.email,
          ip: req.ip
        });
        return sendError({
          res,
          code: httpStatus.FORBIDDEN,
          message: 'Access denied. Super admin privileges required.'
        });
      }
      next();
    });
  } catch (error) {
    logger.error('Super admin middleware error', { 
      error,
      ip: req.ip
    });
    return sendError({
      res,
      code: httpStatus.INTERNAL_SERVER_ERROR,
      message: 'Super admin verification failed'
    });
  }
};

/**
 * Verify Player Middleware
 * For player-specific authentication (unchanged)
 */
export const verifyPlayer = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const token = req.headers.authorization as string;
  const session = await playerVerifyToken(token, tokenTypes.access);
  if (session) {
    req.user = session.user;
    next();
  } else {
    sendError({ res, code: httpStatus.UNAUTHORIZED, message: 'Invalid token' });
    return;
  }
};

/**
 * Verify Migration Password Middleware
 * For migration operations (unchanged)
 */
export const verifyMigrationPass = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const passKey = req.headers['x-key'] as string;

  if (passKey !== config.migration.pass) {
    return sendError({ res, message: 'migration password is incorrect!', code: httpStatus.UNAUTHORIZED })
  }
  next();
};
