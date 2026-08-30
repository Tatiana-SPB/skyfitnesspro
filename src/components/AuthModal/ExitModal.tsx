'use client';
import Link from 'next/link';
import styles from './AuthModal.module.css'; // Проверь путь к стилям, возможно он другой
import { useDispatch } from 'react-redux';
import { clearUser } from '@/store/features/authSlice'; // Путь к твоему слайсу
import Image from 'next/image';

interface ExitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExitModal({ isOpen, onClose }: ExitModalProps) {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('auth_email');
    localStorage.removeItem('auth_token');
    dispatch(clearUser());
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <Link href="/skyfitnesspro/main" className={styles.modal__logo}>
          <Image
            src="/img/logo.png"
            width={220}
            height={35}
            className={styles.logo__image}
            alt="logo"
          />
        </Link>

        <p>Хотите выйти?</p>

        <button
          type="button"
          className={styles.modal__btnSignup}
          onClick={handleLogout}
        >
          Да, выйти
        </button>

        <button
          type="button"
          className={styles.modal__btnEnter}
          onClick={onClose}
        >
          Нет, остаться
        </button>
      </div>
    </div>
  );
}

export default ExitModal;
