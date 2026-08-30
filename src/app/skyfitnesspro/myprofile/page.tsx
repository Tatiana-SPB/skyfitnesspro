'use client';
import AuthModal from '@/components/AuthModal/AuthModal';
import Header from '@/components/Header/Header';
import { useAppSelector } from '@/store/store';
import { useEffect, useState } from 'react';
import styles from './page.module.css';
import Image from 'next/image';
import CourseItem from '@/components/CourseItem/CourseItem';
import { clearUser } from '@/store/features/authSlice';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

export default function MyProfile() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const authState = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      const savedToken = localStorage.getItem('auth_token');
      const savedEmail = localStorage.getItem('auth_email');

      if (savedToken && savedEmail) {
        console.log('Пользователь авторизован через localStorage');
      }
    }
  }, [authState.isAuthenticated]);

  const openAuthModal = () => {
    if (authState.isAuthenticated) {
      router.push('/skyfitnesspro/myprofile');
    }
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_email');
    localStorage.removeItem('auth_token');
    dispatch(clearUser());
    router.push('/skyfitnesspro/main');
  };

  return (
    <>
      <Header
        onOpenModal={openAuthModal}
        isAuthenticated={authState.isAuthenticated}
      />
      {!authState.isAuthenticated && isModalOpen && (
        <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      )}
      <section className={styles.container}>
        <h3 className={styles.descriptionTextTitle}>Профиль</h3>
        <div className={styles.userInfoBox}>
          <Image
            width={220}
            height={35}
            className={styles.userPhoto}
            src="/img/userPhoto.jpg"
            alt="Фото профиля"
          />
          <div className={styles.userInfoText}>
            <p className={styles.userName}>Сергей</p>
            <p className={styles.userEmail}>Логин: </p>
            <button className={styles.userLogout} onClick={handleLogout}>
              Выйти
            </button>
          </div>
        </div>
        <h3 className={styles.descriptionTextTitle}>Мои курсы</h3>
        <section className={styles.course__section}>
          <CourseItem />
        </section>
      </section>
    </>
  );
}
