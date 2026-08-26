import axios from 'axios';
import { BASE_URL } from '@/services/constants';

type authProps = {
  email: string;
  password: string;
};

type signInReturn = {
  email: string;
  _id: number;
};

export async function signIn(userData: authProps): Promise<signInReturn> {
  try {
    const response = await axios.post(BASE_URL + '/auth/login', userData, {
      headers: {
        'Content-Type': 'text/plain',
      },
    });
    return response.data.user;
  } catch (error) {
    let message = 'Неизвестная ошибка при входе';

    if (axios.isAxiosError(error)) {
      if (error.response?.data?.error) {
        message = error.response.data.error;
      } else if (error.message) {
        message = error.message;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    throw new Error(message);
  }
}

export async function signUp({
  email,
  password,
}: authProps): Promise<signInReturn> {
  try {
    const response = await axios.post(
      BASE_URL + '/auth/register',
      { email, password },
      {
        headers: {
          'Content-Type': 'text/plain',
        },
      },
    );
    return response.data.user;
  } catch (error) {
    let message = 'Неизвестная ошибка при входе';

    if (axios.isAxiosError(error)) {
      if (error.response?.data?.error) {
        message = error.response.data.error;
      } else if (error.message) {
        message = error.message;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    throw new Error(message);
  }
}

/*
type accessTokenType = {
  access: string;
};

type refreshTokensType = {
  refresh: string;
};
type tokensType = accessTokenType & refreshTokensType;

export const getTokens = (data: authUserProps): Promise<tokensType> => {
  return axios.post(BASE_URL + '/user/token/', data).then((res) => res.data);
};

export const refreshToken = (refresh: string): Promise<accessTokenType> => {
  return axios
    .post(BASE_URL + '/user/token/refresh/', { refresh })
    .then((res) => res.data);
};*/
