import { WorksType } from '@/sharedTypes/sharedTypes';
import axios from 'axios';
import { BASE_URL } from '../constants';

export const getWorkautInfo = (
  token: string,
  workautId: string,
): Promise<WorksType> => {
  return axios(BASE_URL + `/workouts/${workautId}`, {
    headers: {
      'content-type': '',
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => {
    return res.data;
  });
};

export const getCourseWorkouts = (
  token: string,
  courseId: string,
): Promise<WorksType[]> => {
  return axios(BASE_URL + `/courses/${courseId}/workouts`, {
    headers: {
      'content-type': '',
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => {
    return res.data;
  });
};
