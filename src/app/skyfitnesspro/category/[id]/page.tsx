'use client';
import Header from '@/components/Header/Header';
import { useEffect, useState } from 'react';
import styles from './page.module.css';
import Image from 'next/image';
import { courseType } from '@/sharedTypes/sharedTypes';
import { getCourseById } from '@/services/course/courseApi';
import SectionRunner from '@/components/SectionRunner/SectionRunner';
import { useParams } from 'next/navigation';

export default function CategoryPage() {
  const [course, setCourse] = useState<courseType>();
  const params = useParams();
  const id = params.id as string;

  const banners: Record<string, { cover: string; color: string }> = {
    Yoga: {
      cover: '/img/yoga.jpg',
      color: '#FFC700',
    },
    Stretching: {
      cover: '/img/stretching.jpg',
      color: '#2491D2',
    },
    Fitness: {
      cover: '/img/fitness.jpg',
      color: '#F7A012',
    },
    StepAirobic: {
      cover: '/img/stepaerobics.jpg',
      color: '#FF7E65',
    },
    BodyFlex: {
      cover: '/img/bodyflex.jpg',
      color: '#7D458C',
    },
  };

  useEffect(() => {
    if (!id) return;
    getCourseById(id).then((res) => {
      setCourse(res);
    });
  }, [id]);

  if (!course) {
    return <div>Загрузка...</div>;
  }

  const imagePath = banners[course.nameEN].cover || 'vercel.svg';
  const imagePathColor = banners[course.nameEN].color || 'vercel.svg';
  const fittingList = course.fitting;
  const directionsList = course.directions;

  return (
    <>
      <Header />
      <section className={styles.container}>
        <div
          className={styles.descriptionImgBox}
          style={{ backgroundColor: imagePathColor }}
        >
          <h2 className={styles.descriptionHeading}>{course.nameRU}</h2>
          <Image
            className={styles.descriptionImg}
            width={310}
            height={310}
            src={imagePath}
            alt={course.nameRU}
            priority
          />
        </div>
        <h3 className={styles.descriptionTextTitle}>
          Подойдет для вас, если:{' '}
        </h3>
        <div className={styles.descriptionBox}>
          {fittingList.map((fittingEl, index) => {
            return (
              <div key={index} className={styles.descriptionTextBox}>
                <p className={styles.descriptionTextNum}>{index + 1}</p>
                <p className={styles.descriptionText}>{fittingEl}</p>
              </div>
            );
          })}
        </div>
        <div className={styles.directionsWrapper}>
          <h2 className={styles.heading}>Направления</h2>

          <div className={styles.directionsGrid}>
            {directionsList.map((directionEl, index) => {
              return (
                <span key={index} className={styles.directionItem}>
                  ✦ {directionEl}
                </span>
              );
            })}
          </div>
        </div>
      </section>
      <SectionRunner />
    </>
  );
}
