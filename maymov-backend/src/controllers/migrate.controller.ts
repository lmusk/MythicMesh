import catchAsync from '../utils/catchasync';
import {
  migrateUsers,
} from '../services/migration.service';
import { Request, Response } from '../types';
import { sendSuccess } from '../utils';

export const init = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    await migrateUsers();
    sendSuccess({ res, message: 'success' });
  }
);

export const initUsers = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    await migrateUsers();
    sendSuccess({ res, message: 'success' });
  }
);
