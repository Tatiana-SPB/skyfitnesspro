'use client';
import AuthModal from '@/components/AuthModal/AuthModal';
import Header from '@/components/Header/Header';
import Centerblock from '@/components/Сenterblock/Centerblock';
import { useState } from 'react';

const useAuth = () => ({
  isAuthenticated: false, // <-- ВСТАВЬ СЮДА реальную проверку (например, из localStorage или cookie)
  login: async (email: string, password: string) => {
    // Тут логика отправки на бэкенд и сохранения токена
    console.log('Login attempt:', email, password);
    // await api.login(...)
    // setToken(...)
  },
});

export default function MainPage() {
  const { isAuthenticated, login } = useAuth();
  //const [isModalOpen, setIsModalOpen] = useState(false);

  /*const openAuthModal = () => {
    if (!isAuthenticated) {
      setIsModalOpen(true);
    }
  };*/

  return (
    <div>
      <Header
        //openAuthModal={openAuthModal}
        isAuthenticated={isAuthenticated}
      />
      {/*<AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        //onLogin={login}
      />*/}
      <Centerblock />
    </div>
  );
}
