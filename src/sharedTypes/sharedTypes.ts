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
