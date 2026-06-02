import React, { useMemo } from 'react';
import styles from './Header.module.css';

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export default function Header({ onSearch }) {
  const debouncedSearch = useMemo(() => debounce(onSearch, 500), [onSearch]);

  const handleInput = (e) => {
    debouncedSearch(e.target.value);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      onSearch(e.target.value, true);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandName}>Atmosphere</span>
        <span className={styles.brandSub}>Weather</span>
      </div>
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon} aria-hidden="true">🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search city…"
          onChange={handleInput}
          onKeyDown={handleKey}
          autoComplete="off"
          aria-label="Search for a city"
        />
      </div>
    </header>
  );
}
