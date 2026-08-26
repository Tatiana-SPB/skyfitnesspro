import styles from './SectionRunner.module.css';
import Image from 'next/image';

export default function SectionRunner() {
  return (
    <section className={styles.container}>
      <div className={styles.ctaWrapper}>
        <div className={styles.card}>
          <div className={styles.content}>
            <h2 className={styles.subHeading}>
              Начните путь к&nbsp;новому телу
            </h2>

            <ul className={styles.benefitsList}>
              <li>проработка всех групп мышц</li>
              <li>тренировка суставов</li>
              <li>улучшение циркуляции крови</li>
              <li>упражнения заряжают бодростью</li>
              <li>помогают противостоять стрессам</li>
            </ul>

            <button className={styles.ctaButton}>Добавить курс</button>
          </div>
          <div className={styles.desktopImagePlaceholder}>
            <Image
              width={605}
              height={605}
              src="/img/runner.png"
              alt="Runner"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
