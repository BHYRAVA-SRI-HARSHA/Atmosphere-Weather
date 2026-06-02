import React from 'react';
import { getIcon, fmtDate } from '../utils/weather';
import styles from './DayCard.module.css';

export default function DayCard({ day, isToday }) {
  const icon = getIcon(day.icon);
  const label = isToday ? 'Today' : fmtDate(day.datetime);
  const cond = (day.conditions || '').split(',')[0];

  return (
    <div className={`${styles.card} ${isToday ? styles.today : ''}`}>
      <div className={styles.dayName}>{label}</div>
      <div className={styles.glyph}>{icon}</div>
      <div className={styles.tempHi}>{Math.round(day.tempmax ?? day.temp)}°</div>
      <div className={styles.tempLo}>{day.tempmin != null ? `${Math.round(day.tempmin)}°` : ''}</div>
      <div className={styles.cond}>{cond}</div>
    </div>
  );
}
