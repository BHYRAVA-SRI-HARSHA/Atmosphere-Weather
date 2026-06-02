import React from 'react';
import DayCard from './DayCard';
import { getIcon, fmtTime, sunProgress, uvLabel } from '../utils/weather';
import styles from './Body.module.css';

export default function Body({ data, city, locationSource }) {
  const today = data.days[0];
  const icon = getIcon(today.icon);
  const cityParts = data.resolvedAddress.split(',');
  const cityMain = cityParts[0]?.trim() || city;
  const cityRest = cityParts.slice(1).map((s) => s.trim()).join(', ');
  const uvPct = Math.min(100, Math.round(((today.uvindex || 0) / 11) * 100));
  const prog = sunProgress(today.sunrise, today.sunset);

  const nowHr = new Date().getHours();
  const hours = (today.hours || [])
    .filter((h) => parseInt(h.datetime.split(':')[0]) >= nowHr)
    .slice(0, 10);

  return (
    <main className={styles.main}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.locationLine}>
            <span>📍</span>
            <span>{locationSource === 'geo' ? 'Current location' : 'Search result'}</span>
          </div>
          <h1 className={styles.cityName}>{cityMain}</h1>
          {cityRest && <p className={styles.citySub}>{cityRest}</p>}
          <div className={styles.tempHero}>
            <span className={styles.tempBig}>{Math.round(today.temp)}</span>
            <span className={styles.tempUnit}>°C</span>
          </div>
          <p className={styles.conditionLabel}>{today.description || today.conditions || ''}</p>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.weatherGlyph}>{icon}</div>
        </div>
      </section>

      {/* STATS */}
      <div className={styles.statsRow}>
        <div className={styles.statPill}>
          <span className={styles.pillIcon}>🌡️</span>
          <span className={styles.statVal}>{Math.round(today.feelslike)}°C</span>
          <span className={styles.statLabel}>Feels like</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.pillIcon}>💧</span>
          <span className={styles.statVal}>{today.humidity || '--'}%</span>
          <span className={styles.statLabel}>Humidity</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.pillIcon}>🌬️</span>
          <span className={styles.statVal}>{Math.round(today.windspeed || 0)} km/h</span>
          <span className={styles.statLabel}>Wind</span>
        </div>
        <div className={styles.statPill}>
          <span className={styles.pillIcon}>👁️</span>
          <span className={styles.statVal}>{today.visibility || '--'} km</span>
          <span className={styles.statLabel}>Visibility</span>
        </div>
        {today.precipprob > 0 && (
          <div className={styles.statPill}>
            <span className={styles.pillIcon}>🌂</span>
            <span className={styles.statVal}>{Math.round(today.precipprob)}%</span>
            <span className={styles.statLabel}>Rain chance</span>
          </div>
        )}
      </div>

      {/* HOURLY */}
      {hours.length > 0 && (
        <>
          <p className={styles.sectionTitle}>Hourly</p>
          <div className={styles.hourlyRow}>
            {hours.map((h) => {
              const hParts = h.datetime.split(':');
              let hr = parseInt(hParts[0]);
              const mn = hParts[1];
              const ampm = hr >= 12 ? 'PM' : 'AM';
              hr = hr % 12 || 12;
              return (
                <div key={h.datetime} className={styles.hourChip}>
                  <span className={styles.hourTime}>{hr}:{mn} {ampm}</span>
                  <span className={styles.hourIcon}>{getIcon(h.icon)}</span>
                  <span className={styles.hourTemp}>{Math.round(h.temp)}°</span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* WEEKLY FORECAST */}
      <p className={styles.sectionTitle}>7-day forecast</p>
      <div className={styles.weekGrid}>
        {data.days.slice(0, 7).map((day, i) => (
          <DayCard key={day.datetime} day={day} isToday={i === 0} />
        ))}
      </div>

      {/* SUN + UV */}
      <div className={styles.sunSection}>
        <div className={styles.infoCard}>
          <p className={styles.infoCardTitle}>Daylight</p>
          <div className={styles.sunRow}>
            <div className={styles.sunItem}>
              <div className={styles.sunLabel}>Sunrise</div>
              <div className={styles.sunVal}>🌅 {fmtTime(today.sunrise)}</div>
            </div>
            <div className={styles.sunItem}>
              <div className={styles.sunLabel}>Sunset</div>
              <div className={styles.sunVal}>🌇 {fmtTime(today.sunset)}</div>
            </div>
          </div>
          <div className={styles.sunArc}>
            <div className={styles.sunArcFill} style={{ width: `${prog}%` }} />
          </div>
          <p className={styles.sunPct}>{prog}% of daylight elapsed</p>
        </div>

        <div className={styles.infoCard}>
          <p className={styles.infoCardTitle}>UV Index</p>
          <div className={styles.uvNumber}>
            {today.uvindex || 0}
            <span className={styles.uvLabelText}>{uvLabel(today.uvindex || 0)}</span>
          </div>
          <div className={styles.uvBar}>
            <div className={styles.uvDot} style={{ left: `${uvPct}%` }} />
          </div>
          <div className={styles.uvScale}>
            <span>Low</span><span>Mod</span><span>High</span><span>V.High</span><span>Ext.</span>
          </div>
        </div>
      </div>
    </main>
  );
}
