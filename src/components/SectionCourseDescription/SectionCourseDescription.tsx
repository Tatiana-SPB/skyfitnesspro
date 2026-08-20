import styles from './SectionCourseDescription.module.css';
import Image from 'next/image';

export default function SectionCourseDescription() {
  /* const filteredCourses = courseList.filter((item) => item.nameEn === category);
  console.log(filteredCourses);*/

  return (
    <section className={styles.container}>
      <div className={styles.descriptionImgBox}>
        <h2 className={styles.descriptionHeading}>Йога</h2>
        <Image
          className={styles.descriptionImg}
          width={310}
          height={310}
          src="/img/yoga.jpg"
          alt="yoga"
          priority
        />
      </div>
      <h3 className={styles.descriptionTextTitle}>Подойдет для вас, если: </h3>
      <div className={styles.descriptionBox}>
        <div className={styles.descriptionTextBox}>
          <p className={styles.descriptionTextNum}>1</p>
          <p className={styles.descriptionText}>
            Давно хотели попробовать йогу, но не решались начать
          </p>
        </div>
        <div className={styles.descriptionTextBox}>
          <p className={styles.descriptionTextNum}>2</p>
          <p className={styles.descriptionText}>
            Хотите укрепить позвоночник, избавиться от болей в спине и суставах
          </p>
        </div>
        <div className={styles.descriptionTextBox}>
          <p className={styles.descriptionTextNum}>3</p>
          <p className={styles.descriptionText}>
            Ищете активность, полезную для тела и души{' '}
          </p>
        </div>
      </div>
    </section>
  );
}
