export interface Task {
  title: string;
  time: string;
}

export interface TasksByDate {
  [dateKey: string]: Task[];
}

export interface CalendarDayInfo {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
}
