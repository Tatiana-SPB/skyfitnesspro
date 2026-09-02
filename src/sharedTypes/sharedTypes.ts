export interface courseType {
  _id: string;
  nameEN: string;
  nameRU: string;
  description: string;
  directions: string[];
  fitting: string[];
  difficulty: string;
  durationInDays: number;
  dailyDurationInMinutes: {
    from: number;
    to: number;
  };
  workouts: string[];
}

export interface workoutType {
  _id: string;
  name: string;
  video: string;
  exercises: [
    {
      name: string;
      quantity: number;
      _id: string;
    },
  ];
}

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface HeaderProps {
  isAuthenticated: boolean;
  onOpenModal?: () => void;
}

export type UserType = {
  _id: string;
  email: string;
  password: string;
  selectedCourses: string[];
  courseProgress: string[];
};

export type ExercisesType = {
  name: string;
  quantity: number;
  _id: string;
};

export type WorksType = {
  _id: string;
  name: string;
  video: string;
  exercises: ExercisesType[];
};

export type WorkoutProgressType = {
  workoutId: string;
  workoutCompleted: boolean;
  progressData: number[];
  _id: string;
};

export type CourseProgressType = {
  courseId: string;
  courseCompleted: boolean;
  workoutsProgress: WorkoutProgressType[];
  _id: string;
};
