'use client';

import { useCalendar } from '@/lib/useCalendar';
import { getTodayStr } from '@/lib/constants';
import MonthNavigation from '@/components/MonthNavigation';
import TodayPanel from '@/components/TodayPanel';
import CalendarGrid from '@/components/CalendarGrid';

export default function Home() {
  const {
    year, month, tasks, calendarDays, todayStr,
    goToPrevMonth, goToNextMonth, goToToday,
    addTask, deleteTask,
  } = useCalendar();

  const todayKey = getTodayStr();
  const todayTasks = tasks[todayKey] || [];

  const handleQuickAdd = (title: string) => {
    addTask(todayKey, title, '');
  };

  const handleQuickDelete = (index: number) => {
    deleteTask(todayKey, index);
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>
          📅 Task Calendar
          <span style={{ fontSize: 14, background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: 20 }}>2026</span>
        </h1>
        <p>Click any day to add tasks • Tasks auto-save</p>
      </div>

      <TodayPanel
        tasks={todayTasks}
        todayKey={todayKey}
        onAddTask={handleQuickAdd}
        onDeleteTask={handleQuickDelete}
      />

      <MonthNavigation
        year={year}
        month={month}
        onPrev={goToPrevMonth}
        onNext={goToNextMonth}
        onToday={goToToday}
      />

      <CalendarGrid
        calendarDays={calendarDays}
        tasks={tasks}
        todayStr={todayStr}
        onAddTask={addTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}
