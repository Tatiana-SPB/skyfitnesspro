'use client';
import AuthModal from '@/components/AuthModal/AuthModal';
import Header from '@/components/Header/Header';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/store';
import styles from './page.module.css';
import ProgressModal from '@/components/ProgressModal/ProgressModal';
import { useRouter } from 'next/navigation';

export default function VideoPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalProgressOpen, setIsModalProgressOpen] = useState(false);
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

  const handleProgressClick = () => {
    setIsModalProgressOpen(true);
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
        <h2 className={styles.courseName}>Йога</h2>
        <iframe
          className={styles.exercisesVideo}
          src="https://www.youtube.com/embed/gJPs7b8SpVw"
          title="YouTube video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
        <div className={styles.exercisesWrapper}>
          <p className={styles.exercisesTitle}>Упражнения тренировки 2</p>
          <div className={styles.exercisesBox}>
            {/*fittingList.map((fittingEl, index) => {
              return (
                <div key={index} className={styles.exercisBox}>
                  <p className={styles.exercisName}>{index + 1} Наклоны</p>
                  <input
                    type="range"
                    className={styles.exercisInput}
                    value={{ fittingEl }}
                  ></input>
                </div>
              );
            })*/}
          </div>
          <button className={styles.exercisBtn} onClick={handleProgressClick}>
            Заполнить свой прогресс
          </button>
          {isModalProgressOpen && (
            <ProgressModal
              isOpen={isModalProgressOpen}
              onClose={() => setIsModalProgressOpen(false)}
            />
          )}
        </div>
      </section>
    </>
  );
}
