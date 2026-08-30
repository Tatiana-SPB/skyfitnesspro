'use client';

import styles from './workoutModal.module.css';

export default function WorkoutModal() {
  return (
    <>
      <div className={styles.modalOverlay}>
        <div className={styles.modalContent}>
          <h4 className={styles.workoutHeading}>Выберите тренировку</h4>
          <div className={styles.workoutWpapper}>
            <div className={styles.workoutBox}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="9.5" stroke="black" />
              </svg>
              <div className={styles.workoutBoxText}>
                <p className={styles.workoutTitle}>Утренняя практика</p>
                <p className={styles.workoutCourseName}>Йога на каждый день</p>
              </div>
            </div>
            <div className={styles.workoutBox}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM9.91339 14.1459L15.4134 7.64594L13.8866 6.35406L9.1373 11.9669L6.40258 8.8415L4.89742 10.1585L8.39742 14.1585C8.58922 14.3777 8.86704 14.5024 9.15829 14.5C9.44953 14.4976 9.72525 14.3683 9.91339 14.1459Z"
                  fill="#BCEC30"
                />
              </svg>
              <div className={styles.workoutBoxText}>
                <p className={styles.workoutTitle}>Асаны стоя</p>
                <p className={styles.workoutCourseName}>Йога на каждый день</p>
              </div>
            </div>
          </div>
          <button type="button" className={styles.workoutBtn}>
            Начать
          </button>
        </div>
      </div>
    </>
  );
}
