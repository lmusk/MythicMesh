export interface UserProps {
  modal: boolean;
}

export interface UserListType {
  id?: number;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  role: string;
  balance: number;
  profitLoss: number;
  dmw: number;
  deposit: number;
  withdraw: number;
  utr: number;
  bank_name: string;
  acc_no: string;
  acc_name: string;
  ifsc: string;
  payment_proof: string;
  transaction_id: string;
  panel_name: string;
  panel_link: string;
  count: number;
  bonus: number;
  progress: number;
  status: number;
  contact: string;
  time: string[];
  date: Date | string | number;
}
