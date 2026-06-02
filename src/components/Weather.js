import React, { useState, useEffect, useCallback } from 'react';
import SkyCanvas from './SkyCanvas';
import Header from './Header';
import Body from './Body';
import styles from './Weather.module.css';

const VISUAL_KEY = '6BHXV54C28F5FRDLHZ8T46ARU';
const OPENCAGE_KEY = 'e7cbec4493a84f6b89744cb2d587f992';

export default function Weather() {
  const [phase, setPhase] = useState('loading'); // loading | prompt | data | error
  const [data, setData] = useState(null);
  const [city, setCity] = useState('');
  const [locationSource, setLocationSource] = useState('geo');
  const [error, setError] = useState('');

  const fetchWeather = useCallback(async (location, label, source) => {
    setPhase('loading');
    try {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&key=${VISUAL_KEY}&contentType=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('City not found. Try a different name.');
      const json = await res.json();
      setData(json);
      setCity(label || location);
      setLocationSource(source || 'search');
      setPhase('data');
    } catch (e) {
      setError(e.message || 'Could not fetch weather. Please try again.');
      setPhase('error');
    }
  }, []);

  const initGeo = useCallback(async () => {
    setPhase('loading');
    if (!navigator.geolocation) {
      setPhase('prompt');
      return;
    }
    try {
      const pos = await new Promise((res, rej) =>
        navigator.geolocation.getCurrentPosition(res, rej, { timeout: 10000 })
      );
      const { latitude: lat, longitude: lon } = pos.coords;
      const geoRes = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lon}&key=${OPENCAGE_KEY}`
      );
      const geoData = await geoRes.json();
      const comps = geoData.results[0]?.components || {};
      const cityName = comps.city || comps.town || comps.village || comps.county || 'My Location';
      const region = comps.state || '';
      const label = `${cityName}${region ? ', ' + region : ''}`;
      await fetchWeather(`${lat},${lon}`, label, 'geo');
    } catch {
      setPhase('prompt');
    }
  }, [fetchWeather]);

  useEffect(() => {
    initGeo();
  }, [initGeo]);

  const handleSearch = useCallback((value, immediate) => {
    if (!value.trim()) return;
    fetchWeather(value.trim(), value.trim(), 'search');
  }, [fetchWeather]);

  return (
    <div className={styles.wrapper}>
      <SkyCanvas />
      <div className={styles.content}>
        <Header onSearch={handleSearch} />

        {phase === 'loading' && (
          <div className={styles.centered}>
            <div className={styles.loadingGlyph}>🌤️</div>
            <p className={styles.loadingText}>Reading the skies…</p>
            <p className={styles.loadingSub}>Fetching live conditions</p>
          </div>
        )}

        {phase === 'prompt' && (
          <div className={styles.centered}>
            <div className={styles.permCard}>
              <div className={styles.permGlyph}>🌍</div>
              <h2 className={styles.permTitle}>Your local forecast</h2>
              <p className={styles.permDesc}>
                Allow location access for automatic local weather, or search for any city using the bar above.
              </p>
              <button className={styles.btn} onClick={initGeo}>
                Use my location
              </button>
            </div>
          </div>
        )}

        {phase === 'error' && (
          <div className={styles.centered}>
            <div className={styles.errorGlyph}>⛈️</div>
            <h2 className={styles.errorTitle}>Couldn't load weather</h2>
            <p className={styles.errorMsg}>{error}<br />Try searching for a city above.</p>
          </div>
        )}

        {phase === 'data' && data && (
          <Body data={data} city={city} locationSource={locationSource} />
        )}
      </div>
    </div>
  );
}
