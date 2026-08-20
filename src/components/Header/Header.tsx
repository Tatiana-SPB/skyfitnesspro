import Link from 'next/link';
import styles from './header.module.css';
import Image from 'next/image';

export default function Header() {
  return (
    <>
      <header id="header" className={styles.header}>
        <div className={styles.header__block}>
          <Link href={'#'}>
            <Image
              width={220}
              height={35}
              className={styles.logo__image}
              src="/img/logo.png"
              alt={'logo'}
            />
          </Link>
          <p className={styles.header__descpiption}>
            Онлайн-тренировки для занятий дома
          </p>
        </div>
        <button
          className={styles.header__button}
        >
          Войти
        </button>
      </header>
    </>
  );
}
