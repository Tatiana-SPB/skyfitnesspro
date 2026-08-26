'use client';

import Link from 'next/link';
import styles from './AuthModal.module.css';
import { useState } from 'react';
import { signIn, signUp } from '@/services/auth/authApi';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import classNames from 'classnames';
import Image from 'next/image';

type FormData = {
  email: string;
  password: string;
  confirmPassword?: string;
};

export default function AuthModal({ isSignUp }: { isSignUp: boolean }) {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // 1. Валидация ДО запроса
    if (!formData.email.trim()) {
      setErrorMessage('Введите логин/почту');
      return;
    }
    if (!formData.password.trim()) {
      setErrorMessage('Введите пароль');
      return;
    }

    if (isSignUp) {
      if (!formData.confirmPassword?.trim()) {
        setErrorMessage('Повторите пароль');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage('Пароли не совпадают');
        return;
      }
    }

    setIsLoading(true);

    try {
      const data = !isSignUp
        ? await signIn({ email: formData.email, password: formData.password })
        : await signUp({
            email: formData.email,
            password: formData.password,
          });

      localStorage.setItem('userInfo', JSON.stringify(data));
      if (isSignUp) {
        setSuccessMessage(
          'Регистрация прошла успешно! Перенаправляем на главную...',
        );
      }

      router.push('/skyfitnesspro/main');
    } catch (error) {
      let msg = 'Произошла ошибка';

      if (error instanceof AxiosError) {
        if (error.response?.data?.error) {
          msg = error.response.data.error;
        } else if (error.message) {
          msg = error.message;
        }
      } else if (error instanceof Error) {
        msg = error.message;
      }

      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Link href="/skyfitnesspro/main">
        <div className={styles.modal__logo}>
          <Image
            width={220}
            height={35}
            className={styles.logo__image}
            src="/img/logo.png"
            alt="logo"
          />
        </div>
      </Link>

      {successMessage && (
        <div
          className={classNames(styles.errorContainer, styles.successMessage)}
        >
          {successMessage}
        </div>
      )}
      <input
        className={classNames(styles.modal__input, styles.login)}
        type="text"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        value={formData.email}
      />
      <input
        className={styles.modal__input}
        type="password"
        name="password"
        placeholder="Пароль"
        onChange={handleChange}
        value={formData.password}
      />

      {isSignUp && (
        <input
          className={styles.modal__input}
          type="password"
          name="confirmPassword"
          placeholder="Повторите пароль"
          onChange={handleChange}
          value={formData.confirmPassword || ''}
        />
      )}

      <div className={styles.errorContainer}>{errorMessage}</div>

      <button
        className={styles.modal__btnEnter}
        onClick={onSubmit}
        disabled={isLoading}
        type="button"
      >
        {isLoading ? 'Обработка...' : 'Войти'}
      </button>
      <button
        className={styles.modal__btnSignup}
        onClick={onSubmit}
        disabled={isLoading}
        type="button"
      >
        {isLoading ? 'Обработка...' : 'Зарегистрироваться'}
      </button>
    </>
  );
}
