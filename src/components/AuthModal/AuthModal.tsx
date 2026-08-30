'use client';

import Link from 'next/link';
import styles from './AuthModal.module.css';
import { useState } from 'react';
import { signIn, signUp } from '@/services/auth/authApi';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import classNames from 'classnames';
import Image from 'next/image';
import { AuthModalProps } from '@/sharedTypes/sharedTypes';
import { validatePassword } from '@/utils/passwordValidation';
import { useDispatch } from 'react-redux';
import { setAuthSuccess } from '@/store/features/authSlice';

type FormData = {
  email: string;
  password: string;
  confirmPassword?: string;
};

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [isSignUp, setIsSignUp] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'password') {
      const validation = validatePassword(value);
      setPasswordErrors(validation.errors);
    }
  };

  const onSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Введите корректный Email');
      return;
    }

    if (isSignUp) {
      const validation = validatePassword(formData.password);
      if (!validation.isValid) {
        setPasswordErrors(validation.errors);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setErrorMessage('Пароли не совпадают');
        return;
      }
    } else {
      if (formData.password.length < 6 && passwordErrors.length > 0) {
        setErrorMessage('Длина пароля должна быть не менее 6 символов');
      }
    }

    setIsLoading(true);

    try {
      let result;
      if (!isSignUp) {
        result = await signIn({
          email: formData.email,
          password: formData.password,
        });
        dispatch(
          setAuthSuccess({ email: formData.email, token: result.data.token }),
        );
        router.push('/skyfitnesspro/main');
        onClose();
      } else {
        result = await signUp({
          email: formData.email,
          password: formData.password,
        });

        setErrorMessage('');
        setPasswordErrors([]);
        setFormData({ email: '', password: '', confirmPassword: '' });
        setIsSignUp(false);
      }
    } catch (error) {
      let msg = 'Произошла ошибка';

      if (error instanceof AxiosError) {
        msg = error.message;
      }
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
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
        {passwordErrors.length > 0 && (
          <ul className={styles.passwordErrors}>
            {passwordErrors.map((err, idx) => (
              <li key={idx} style={{ color: 'red', fontSize: '0.8rem' }}>
                {err}
              </li>
            ))}
          </ul>
        )}

        <button
          className={styles.modal__btnEnter}
          onClick={onSubmit}
          disabled={isLoading}
          type="button"
        >
          {isLoading
            ? 'Обработка...'
            : isSignUp
              ? 'Зарегистрироваться'
              : 'Войти'}
        </button>
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className={styles.modal__btnSignup}
        >
          {isSignUp ? (
            <>
              {'Уже есть аккаунт?   '}
              <span className={styles.underline}>Войти</span>
            </>
          ) : (
            <>
              {'Нет аккаунта?   '}
              <span className={styles.underline}>Зарегистрироваться</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
