'use client';
import Link from 'next/link';
import styles from './header.module.css';
import Image from 'next/image';
import { HeaderProps } from '@/sharedTypes/sharedTypes';

export default function Header({ isAuthenticated, onOpenModal }: HeaderProps) {
  return (
    <>
      <header id="header" className={styles.header}>
        <div className={styles.header__block}>
          <Link href={`/skyfitnesspro/main`}>
            <Image
              width={220}
              height={35}
              className={styles.logo__image}
              src="/img/logo.png"
              alt={'logo'}
            />
          </Link>
          <p className={styles.header__description}>
            Онлайн-тренировки для занятий дома
          </p>
        </div>
        <button
          className={styles.header__button}
          onClick={onOpenModal}
          style={{
            backgroundColor: isAuthenticated ? 'transparent' : '#bcec30',
          }}
        >
          {isAuthenticated ? (
            <div className={styles.userBox}>
              <svg
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M41.6667 20.8333C41.6667 32.3393 32.3393 41.6667 20.8333 41.6667C9.3274 41.6667 0 32.3393 0 20.8333C0 9.3274 9.3274 0 20.8333 0C32.3393 0 41.6667 9.3274 41.6667 20.8333ZM33.3333 28.2738C33.3333 31.7256 27.7369 35.4167 20.8333 35.4167C13.9298 35.4167 8.33333 31.7256 8.33333 28.2738C8.33333 24.822 13.9298 22.9167 20.8333 22.9167C27.7369 22.9167 33.3333 24.822 33.3333 28.2738ZM20.8333 18.75C24.2851 18.75 27.0833 15.9518 27.0833 12.5C27.0833 9.04822 24.2851 6.25 20.8333 6.25C17.3816 6.25 14.5833 9.04822 14.5833 12.5C14.5833 15.9518 17.3816 18.75 20.8333 18.75Z"
                  fill="#D9D9D9"
                />
              </svg>
              <p className={styles.userName}>Сергей</p>
              <svg
                width="13"
                height="8"
                viewBox="0 0 13 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.0624 0.707154L6.38477 6.38477L0.707152 0.707154"
                  stroke="black"
                  strokeWidth="2"
                />
              </svg>
            </div>
          ) : (
            'Войти'
          )}
        </button>
      </header>
    </>
  );
}
