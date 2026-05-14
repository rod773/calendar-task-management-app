'use client';

import { MONTH_NAMES } from '@/lib/constants';

interface Props {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function MonthNavigation({ year, month, onPrev, onNext, onToday }: Props) {
  return (
    <div className="month-nav">
      <button className="nav-btn" onClick={onPrev}>←</button>
      <div className="current-month-display">{MONTH_NAMES[month]} {year}</div>
      <button className="nav-btn" onClick={onNext}>→</button>
      <button className="today-btn" onClick={onToday}>Today</button>
    </div>
  );
}
