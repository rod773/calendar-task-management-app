'use client';

import type { TasksByDate, Task } from './types';
import { STORAGE_KEY } from './constants';

export function loadTasks(): TasksByDate {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 5);
  const nextWeekStr = nextWeek.toISOString().split('T')[0];

  const sample: TasksByDate = {};
  sample[todayStr] = [
    { title: 'Meeting with Alex', time: '09:00' },
    { title: "Anna's birthday party", time: '19:00' },
    { title: 'Morning yoga class', time: '07:00' },
  ];
  sample[tomorrowStr] = [
    { title: 'Flight to Italy', time: '13:30' },
    { title: 'On-line registration', time: '10:00' },
  ];
  sample[nextWeekStr] = [
    { title: 'Flight to Amsterdam', time: '18:25' },
    { title: 'Call to Alex', time: '15:00' },
  ];

  return sample;
}

export function saveTasks(tasks: TasksByDate): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
