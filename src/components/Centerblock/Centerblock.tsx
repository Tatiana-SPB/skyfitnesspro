'use client';
import Image from 'next/image';
import CourseItem from '../CourseItem/CourseItem';
import styles from './Centerblock.module.css';

export default function Centerblock() {
  return (
    <div className={styles.centerblock__main}>
      <section className={styles.top__section}>
        <h1 className={styles.top__heading}>
          Начните заниматься спортом и улучшите качество жизни
        </h1>
        <Image
          className={styles.top__callout}
          width={288}
          height={120}
          src="/img/top__callout.png"
          alt="top__callout"
          style={{ objectFit: 'cover' }}
          priority
        />
      </section>
      <section className={styles.course__section}>
        <CourseItem />
      </section>
      <section className={styles.course__section_link}>
        <a href="#header" className={styles.course__anchor}>
          Наверх
        </a>
      </section>
    </div>
  );
}
