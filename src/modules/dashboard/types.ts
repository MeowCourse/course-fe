export type Stat = {
  id: string;
  label: string;
  value: number;
  delta?: {
    value: number; // positive for increase, negative for decrease
    label?: string;
  };
  icon?: React.ReactNode;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  progress: number; // 0 - 100
  lessons: number;
  updatedAt: string; // ISO date string
};