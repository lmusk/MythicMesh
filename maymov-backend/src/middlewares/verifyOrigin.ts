// middleware/domainCheck.ts
import { Request, Response, NextFunction } from 'express';
import { allowedOrigin, OriginContext } from '../config/domain.whitelists';

export const verifyOrigin = (context: OriginContext) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    console.log(`Request origin: ${origin} | Context: ${context}`);

    const allowed = allowedOrigin[context]!;

    if (origin && allowed.includes(origin)) {
      return next();
    }

    return res.status(403).json({
      status: false,
      errorMessage: 'Forbidden: Invalid origin',
    });
  };
};