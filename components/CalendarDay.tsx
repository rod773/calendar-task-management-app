'use client';

import type { CalendarDayInfo, Task } from '@/lib/types';

interface Props {
  day: CalendarDayInfo;
  tasks: Task[];
  isToday: boolean;
  onOpen: (date: Date) => void;
}

export default function CalendarDay({ day, tasks, isToday, onOpen }: Props) {
  const dateObj = day.date;

  return (
    <div
      className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''}`}
      onClick={() => onOpen(dateObj)}
    >
      <div className={`day-number ${isToday ? 'today-highlight' : ''}`}>
        {day.dayNumber}
      </div>
      {tasks.length > 0 && (
        <div className="day-events">
          {tasks.slice(0, 2).map((task, i) => {
            const timeStr = task.time ? task.time.substring(0, 5) + ' ' : '';
            const label = task.title.length > 20 ? task.title.substring(0, 18) + '...' : task.title;
            return (
              <div key={i} className="day-event-item">
                {timeStr}{label}
              </div>
            );
          })}
          {tasks.length > 2 && (
            <div className="more-indicator">+{tasks.length - 2} more</div>
          )}
        </div>
      )}
    </div>
  );
}
