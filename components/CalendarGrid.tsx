'use client';

import { useState, useCallback } from 'react';
import { WEEKDAYS } from '@/lib/constants';
import type { CalendarDayInfo, Task, TasksByDate } from '@/lib/types';
import CalendarDay from './CalendarDay';
import TaskModal from './TaskModal';

interface Props {
  calendarDays: CalendarDayInfo[];
  tasks: TasksByDate;
  todayStr: string;
  onAddTask: (dateKey: string, title: string, time: string) => void;
  onDeleteTask: (dateKey: string, index: number) => void;
}

export default function CalendarGrid({ calendarDays, tasks, todayStr, onAddTask, onDeleteTask }: Props) {
  const [modalDate, setModalDate] = useState<Date | null>(null);

  const openModal = useCallback((date: Date) => setModalDate(date), []);
  const closeModal = useCallback(() => setModalDate(null), []);

  const dateKey = modalDate ? modalDate.toISOString().split('T')[0] : '';
  const modalTasks: Task[] = modalDate && tasks[dateKey] ? tasks[dateKey] : [];

  const handleAddTask = useCallback((title: string, time: string) => {
    if (!modalDate) return;
    onAddTask(modalDate.toISOString().split('T')[0], title, time);
  }, [modalDate, onAddTask]);

  const handleDeleteTask = useCallback((index: number) => {
    if (!modalDate) return;
    onDeleteTask(modalDate.toISOString().split('T')[0], index);
  }, [modalDate, onDeleteTask]);

  return (
    <>
      <div className="calendar-container">
        <div className="weekdays">
          {WEEKDAYS.map((wd) => (
            <div key={wd} className="weekday">{wd}</div>
          ))}
        </div>
        <div className="calendar-grid">
          {calendarDays.map((day, idx) => {
            const key = day.date.toISOString().split('T')[0];
            const dayTasks = tasks[key] || [];
            const isToday = key === todayStr;
            return (
              <CalendarDay
                key={idx}
                day={day}
                tasks={dayTasks}
                isToday={isToday}
                onOpen={openModal}
              />
            );
          })}
        </div>
      </div>
      <TaskModal
        date={modalDate}
        tasks={modalTasks}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
        onClose={closeModal}
      />
    </>
  );
}
