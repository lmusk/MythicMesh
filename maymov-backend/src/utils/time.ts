import moment from 'moment-timezone';

export const getIndiatime = (): Date => {
  return moment.tz('Asia/Kolkata').toDate();
};