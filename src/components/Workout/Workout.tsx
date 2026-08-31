'use client';

import { calculatingProgress } from '@/utils/calculatingProgress';
import styles from '../WorkoutModal/workoutModal.module.css';
import { useAppSelector } from '@/store/store';
import { getNameExercise } from '@/utils/croppingLines';
import { useEffect, useState } from 'react';
import ProgressModal from '../ProgressModal/ProgressModal';
import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { WorkoutProgressType, WorksType } from '@/sharedTypes/sharedTypes';
import {
  setFetchIsLoading,
  setVisibleProgressModal,
  setWorkoutProgress,
} from '@/store/features/courseSlice';
import {
  getWorkoutProgress,
  removeWorkoutProgress,
} from '@/services/progressApi/progressApi';
import ProgressModalSuccess from '../ProgressModal/ProgressModalSuccess';

type WorkoutTypeProp = {
  workout: WorksType;
  workProgress: WorkoutProgressType;
};

export default function Workout() {
  const [isModalProgressOpen, setIsModalProgressOpen] = useState(false);
  const dispatch = useDispatch();
  const { token } = useAppSelector((state) => state.auth);
  const {
    selectedWorkout,
    selectCoursName,
    workoutProgress,
    visibleProgressModal,
    selectCourseId,
    selectWorkoutId,
    visibleChekProgress,
    fetchIsLoading,
  } = useAppSelector((state) => state.course);

  const [progressData, setProgressData] = useState<number[]>([]);
  const [progressExercise, setProgressExercise] = useState(false);
  const [finish, setFinish] = useState(false);

  useEffect(() => {
    if (!workoutProgress || !workoutProgress.progressData) {
      const length = selectedWorkout?.exercises.length ?? 0;
      const arr = Array.from({ length: length }, () => 0);
      setProgressData(arr);
      setFinish(false);
      setProgressExercise(false);
    } else {
      setProgressData(workoutProgress.progressData);
      setProgressExercise(true);
      if (workoutProgress.workoutCompleted === true) {
        setFinish(true);
      } else {
        setFinish(false);
      }
    }
  }, [workoutProgress, selectedWorkout]);

  const openProgressModal = () => {
    dispatch(setVisibleProgressModal(true));
  };

  const removeProgress = () => {
    removeWorkoutProgress(token, selectCourseId, selectWorkoutId)
      .then(() => {
        console.log('Выполнился запрос на удаление');
        return getWorkoutProgress(token, selectCourseId, selectWorkoutId);
      })
      .then((res) => {
        dispatch(setWorkoutProgress(res));
      })
      .catch((error) => {
        if (error instanceof AxiosError) {
          if (error.message) {
            alert(error.message);
          } else if (error.request) {
            alert('Отсутствует интернет. Попробуйте позже');
          } else {
            alert('Неизвестная ошибка');
          }
        }
      })
      .finally(() => {
        dispatch(setFetchIsLoading(false));
      });
  };

  return (
    <div className={styles.workout}>
      <h2 className={styles.workout__name}>{selectCoursName}</h2>
      {selectedWorkout ? (
        <>
          <iframe
            className={styles.workout__video}
            src={`${selectedWorkout?.video}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            width={1160}
            height={639}
          ></iframe>
          <iframe
            className={styles.workoutMobile__video}
            src={`${selectedWorkout?.video}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            width={343}
            height={189}
          ></iframe>
        </>
      ) : (
        <div className={styles.workout__video}></div>
      )}
      <div className={styles.workout__box}>
        <h3 className={styles.workout__title}>Упражнения тренировки </h3>
        <div className={styles.workout__exercises}>
          {fetchIsLoading
            ? 'Загружаем тренировки...'
            : selectedWorkout?.exercises.map((exercise, idx) => {
                const progressExercise = calculatingProgress(
                  progressData[idx],
                  exercise.quantity,
                );

                return (
                  <div
                    key={`${exercise._id}`}
                    className={styles.workout__exercise}
                  >
                    <p
                      className={styles.exercise__name}
                    >{`${getNameExercise(exercise.name)} ${progressExercise}%`}</p>
                    <div className={styles.exercise__progress}>
                      <div
                        className={styles.progress}
                        style={{
                          width: `${calculatingProgress(progressData[idx], exercise.quantity)}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
        </div>
        {finish ? (
          <button className={styles.workout__button} onClick={removeProgress}>
            Сбросить прогресс тренировки
          </button>
        ) : (
          <button
            className={styles.workout__button}
            onClick={openProgressModal}
          >
            {progressExercise
              ? 'Обновить свой прогресс'
              : 'Заполнить свой прогресс'}
          </button>
        )}
      </div>
      {visibleProgressModal ? (
        <ProgressModal
          isOpen={isModalProgressOpen}
          onClose={() => setIsModalProgressOpen(false)}
          valuesNull={progressData}
        />
      ) : (
        <></>
      )}
      {visibleChekProgress ? <ProgressModalSuccess /> : <></>}
    </div>
  );
}
