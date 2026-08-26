import axios from 'axios';
import { BASE_URL } from '../constants';
import { courseType } from '@/sharedTypes/sharedTypes';

const inicialCourseType = {
  _id: '',
  nameEN: '',
  nameRU: '',
  description: '',
  directions: [],
  fitting: [],
  difficulty: '',
  durationInDays: 0,
  dailyDurationInMinutes: {
    from: 0,
    to: 0,
  },
  workouts: [],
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
