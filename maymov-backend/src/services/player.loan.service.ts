import { AnyObject, Types } from 'mongoose';
import { PlayerLoan, IPlayerLoan } from '../models';
import { PagenationProps, Pagination } from 'index';

export const getOne = (loanId: Types.ObjectId): Promise<IPlayerLoan> => {
  return PlayerLoan.findById(loanId);
};

export const getByPlayer = async (
  userId: Types.ObjectId
): Promise<IPlayerLoan[]> => {
  return await PlayerLoan.find({ userId }).sort({ createdAt: -1 });
};

export const getPagination = (
  params: PagenationProps
): Promise<Pagination<IPlayerLoan>> => {
  return PlayerLoan.paginate(
    {},
    {
      page: params.page,
      limit: params.pageSize,
      sortBy: 'order:asc',
      populate: 'userId'
    }
  );
};

export const create = (loan: Partial<IPlayerLoan>): Promise<IPlayerLoan> => {
  return PlayerLoan.create(loan);
};

export const updateOne = (
  loanId: Types.ObjectId,
  updateData: Partial<IPlayerLoan>
): Promise<IPlayerLoan> => {
  return PlayerLoan.findByIdAndUpdate(loanId, updateData, {
    new: true,
    upsert: true
  });
};

export const deleteOne = (loanId: Types.ObjectId): Promise<AnyObject> => {
  return PlayerLoan.deleteOne({ _id: loanId });
};
