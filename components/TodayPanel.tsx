'use client';

import { useState } from 'react';
import type { Task } from '@/lib/types';
import { getTodayStr, escapeHtml } from '@/lib/constants';

interface Props {
  tasks: Task[];
  todayKey: string;
  onAddTask: (title: string) => void;
  onDeleteTask: (index: number) => void;
}

export default function TodayPanel({ tasks, todayKey, onAddTask, onDeleteTask }: Props) {
  const [input, setInput] = useState('');

  const handleQuickAdd = () => {
    const title = input.trim();
    if (!title) return;
    onAddTask(title);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleQuickAdd();
  };

  return (
    <div className="today-panel">
      <div className="today-title">
        <span style={{ fontSize: 24 }}>📋</span>
        <h2>Today's Tasks</h2>
      </div>
      <div className="task-items">
        {tasks.length === 0 ? (
          <span style={{ color: '#999', fontSize: 12 }}>✨ No tasks for today</span>
        ) : (
          tasks.map((task, idx) => (
            <div key={idx} className="task-badge">
              ⏰ {task.time ? task.time.substring(0, 5) : 'anytime'} • {escapeHtml(task.title.length > 25 ? task.title.substring(0, 22) + '...' : task.title)}
              <span className="delete-task" onClick={(e) => { e.stopPropagation(); onDeleteTask(idx); }}>✕</span>
            </div>
          ))
        )}
      </div>
      <div className="add-task-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="New task..."
        />
        <button onClick={handleQuickAdd}>+ Add</button>
      </div>
    </div>
  );
}
