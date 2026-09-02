import axios from 'axios';
import { BASE_URL } from '../constants';
import { courseType, workoutType } from '@/sharedTypes/sharedTypes';

type addUserCourseReturnType = {
  message: string;
};

export const getallCourses = async (): Promise<courseType[]> => {
  return await axios(BASE_URL + '/courses').then((res) => {
    return res.data;
  });
};

export const getCourseById = async (courseId: string): Promise<courseType> => {
  return await axios(BASE_URL + `/courses/${courseId}`).then((res) => {
    return res.data;
  });
};

export const getAllWorkoutsCourse = async (
  courseId: string,
): Promise<courseType> => {
  return await axios(BASE_URL + `/courses/${courseId}/workouts`).then((res) => {
    return res.data;
  });
};

export const addUserCourse = (
  token: string,
  courseId: string,
): Promise<addUserCourseReturnType> => {
  return axios
    .post(
      BASE_URL + `/users/me/courses`,
      { courseId: courseId },
      {
        headers: {
          'content-type': '',
          Authorization: `Bearer ${token}`,
        },
      },
    )
    .then((res) => {
      return res.data;
    });
};

export const removeUserCourse = (
  token: string,
  courseId: string,
): Promise<addUserCourseReturnType> => {
  return axios
    .delete(BASE_URL + `/users/me/courses/${courseId}`, {
      headers: {
        'content-type': '',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      return res.data;
    });
};

export const getWorkoutById = async (
  workoutId: string,
): Promise<workoutType[]> => {
  return await axios(BASE_URL + `/workouts/${workoutId}`).then((res) => {
    return res.data;
  });
};
