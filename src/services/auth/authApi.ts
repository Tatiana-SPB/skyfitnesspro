import axios from 'axios';
import { BASE_URL } from '@/services/constants';
import { UserType } from '@/sharedTypes/sharedTypes';

type authProps = {
  email: string;
  password: string;
};

export type AuthReturnLogin = {
  token: string;
};

export type AuthReturnRegister = {
  message: string;
};

export function signIn(userData: authProps) {
  return axios.post(BASE_URL + '/auth/login', userData, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}

export async function signUp({ email, password }: authProps) {
  return axios.post(
    BASE_URL + '/auth/register',
    { email, password },
    {
      headers: {
        'Content-Type': 'text/plain',
      },
    },
  );
}

export const getUserInfo = (token: string): Promise<UserType> => {
  return axios(BASE_URL + `/api/fitness/users/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => {
    return res.data.user;
  });
};
