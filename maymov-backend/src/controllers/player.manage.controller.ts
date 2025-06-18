import catchAsync from '../utils/catchasync';
import { Request, Response } from '../types';
import {
  create,
  deleteOne,
  getByPaginate,
  updateOne,
  resetPass
} from '../services/player.manage.service';
import { getAdmin } from '../services/usermanage.service';
import { sendError, sendSuccess } from '../utils';

export const getPlayers = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation } = req.body;
    const data = await getByPaginate(pagenation);
    sendSuccess({ res, data });
  }
);

export const getAdmins = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const admins = await getAdmin(req.user);
    const data = admins.map((item) => ({ label: item.email, value: item._id }));
    sendSuccess({ res, data });
  }
);

export const createPlayer = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, user } = req.body;

    const sh = await create(user, res);
    if (sh) {
      const data = await getByPaginate(pagenation);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const updatePlayer = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, user } = req.body;
    delete user.password;
    const sh = await updateOne(user);
    if (sh) {
      const data = await getByPaginate(pagenation);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const deletePlayer = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { pagenation, _id } = req.body;
    const dh = await deleteOne(_id);
    if (dh) {
      const data = await getByPaginate(pagenation);
      sendSuccess({ res, data });
    } else {
      sendError({ res });
    }
  }
);

export const reset = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { _id, password } = req.body;
    const updatedResult = await resetPass({ _id, password });
    if (updatedResult) {
      sendSuccess({ res });
    } else {
      sendError({ res, message: "Can't perform this action" });
    }
  }
);
