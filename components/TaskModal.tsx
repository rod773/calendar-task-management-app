'use client';

import { useState, useEffect } from 'react';
import type { Task } from '@/lib/types';
import { formatDateHeader, escapeHtml } from '@/lib/constants';

interface Props {
  date: Date | null;
  tasks: Task[];
  onAddTask: (title: string, time: string) => void;
  onDeleteTask: (index: number) => void;
  onClose: () => void;
}

export default function TaskModal({ date, tasks, onAddTask, onDeleteTask, onClose }: Props) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    setTitle('');
    setTime('');
  }, [date]);

  if (!date) return null;

  const dateKey = date.toISOString().split('T')[0];
  const formatted = formatDateHeader(date);
  const isOpen = date !== null;

  const handleAdd = () => {
    const t = title.trim();
    if (!t) return;
    onAddTask(t, time);
    setTitle('');
    setTime('');
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={handleOverlayClick}>
      <div className="modal-content">
        <h3>📌 {formatted}</h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task name (e.g., Meeting with Alex)"
          onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button className="save-btn" onClick={handleAdd} style={{ width: '100%', marginBottom: 10 }}>
          + Add Task
        </button>
        <div className="event-list">
          <div className="event-list-title">📝 Tasks on this day</div>
          {tasks.length === 0 ? (
            <div className="no-events">✨ No tasks yet. Add one above!</div>
          ) : (
            tasks.map((event, idx) => (
              <div key={idx} className="event-item">
                <span>{event.time ? event.time.substring(0, 5) + ' — ' : ''}{escapeHtml(event.title)}</span>
                <span className="delete-event" onClick={() => onDeleteTask(idx)}>🗑️</span>
              </div>
            ))
          )}
        </div>
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
