import axios from 'axios';
import { BASE_URL } from '@/services/constants';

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

type accessTokenType = {
  access: string;
};

type refreshTokensType = {
  refresh: string;
};

type tokensType = accessTokenType & refreshTokensType;

export const getTokens = (data: authProps): Promise<tokensType> => {
  return axios.post(BASE_URL + '/user/token/', data).then((res) => res.data);
};

export const refreshToken = (refresh: string): Promise<accessTokenType> => {
  return axios
    .post(BASE_URL + '/user/token/refresh/', { refresh })
    .then((res) => res.data);
};
