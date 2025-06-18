import httpStatus from 'http-status';
import catchAsync from '../utils/catchasync';
import { Request, Response } from '../types';
import {
  create,
  deleteOne,
  getByPaginate,
  updateOne,
  resetPass
} from '../services/usermanage.service';
import { sendError, sendSuccess } from '../utils';

export const getUsers = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation } = req.body;
    const data = await getByPaginate(pagenation, req.user);
    sendSuccess({ res, data });
  }
);

export const createUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, user } = req.body;
    user.createdby = req.user.email;
    const sh = await create(user);
    if (sh) {
      const data = await getByPaginate(pagenation, req.user);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const updateUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, user } = req.body;
    delete user.password;
    const sh = await updateOne(user);
    if (sh) {
      const data = await getByPaginate(pagenation, req.user);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const deleteUser = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, _id } = req.body;
    const dh = await deleteOne({ _id });
    if (dh) {
      const data = await getByPaginate(pagenation, req.user);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const reset = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { _id, password } = req.body;
    const updated = await resetPass({ _id, password });
    if (updated) {
      sendSuccess({ res });
    } else {
      sendError({
        res,
        message: "Can't perform this action",
        code: httpStatus.OK
      });
    }
  }
);
