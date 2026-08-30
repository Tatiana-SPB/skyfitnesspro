'use client';
import AuthModal from '@/components/AuthModal/AuthModal';
import Centerblock from '@/components/Centerblock/Centerblock';
import Header from '@/components/Header/Header';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/store';
import { useRouter } from 'next/navigation';
//import WorkoutModal from '@/components/WorkoutModal/WorkoutModal';

export default function MainPage() {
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

  return (
    <div>
      <Header
        onOpenModal={openAuthModal}
        isAuthenticated={authState.isAuthenticated}
      />
      {!authState.isAuthenticated && isModalOpen && (
        <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      )}
      <Centerblock />
      {/*<WorkoutModal />*/}
    </div>
  );
}
