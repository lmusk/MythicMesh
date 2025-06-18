import axios from 'utils/axios';
import endpoints from './endpoints';

// Login API
export const login = async (
  email: string,
  password: string,
  keepSignedIn: boolean
) => {
  return axios.post(endpoints.login, { email, password, keepSignedIn });
};


export const getProfile = async () => {
  return axios.get(endpoints.profile);
};

export const refreshSession = async () => {
  return axios.post(endpoints.refresh);
};