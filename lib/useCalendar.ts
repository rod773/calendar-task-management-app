'use client';

import { useState, useCallback, useEffect } from 'react';
import type { TasksByDate, CalendarDayInfo } from './types';
import { loadTasks, saveTasks } from './storage';
import { getDaysInMonth, getFirstDayOfMonth, getTodayStr } from './constants';

function buildCalendarDays(year: number, month: number): CalendarDayInfo[] {
  const startOffset = getFirstDayOfMonth(year, month);
  const daysInMonth = getDaysInMonth(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1);
  const days: CalendarDayInfo[] = [];

  for (let i = 0; i < startOffset; i++) {
    const dayNum = prevMonthDays - startOffset + i + 1;
    days.push({ date: new Date(year, month - 1, dayNum), dayNumber: dayNum, isCurrentMonth: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ date: new Date(year, month, d), dayNumber: d, isCurrentMonth: true });
  }

  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ date: new Date(year, month + 1, i), dayNumber: i, isCurrentMonth: false });
  }

  return days;
}

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [tasks, setTasks] = useState<TasksByDate>({});

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  const persistTasks = useCallback((updated: TasksByDate) => {
    setTasks(updated);
    saveTasks(updated);
  }, []);

  const calendarDays = buildCalendarDays(year, month);
  const todayStr = getTodayStr();

  const goToPrevMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 0) { setYear((y) => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 11) { setYear((y) => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }, []);

  const addTask = useCallback((dateKey: string, title: string, time: string) => {
    const updated = { ...tasks };
    if (!updated[dateKey]) updated[dateKey] = [];
    updated[dateKey] = [...updated[dateKey], { title, time }];
    persistTasks(updated);
  }, [tasks, persistTasks]);

  const deleteTask = useCallback((dateKey: string, index: number) => {
    const updated = { ...tasks };
    if (updated[dateKey]) {
      const arr = [...updated[dateKey]];
      arr.splice(index, 1);
      if (arr.length === 0) {
        delete updated[dateKey];
      } else {
        updated[dateKey] = arr;
      }
      persistTasks(updated);
    }
  }, [tasks, persistTasks]);

  return {
    year,
    month,
    tasks,
    calendarDays,
    todayStr,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    addTask,
    deleteTask,
  };
}
