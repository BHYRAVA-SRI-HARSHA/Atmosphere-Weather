export const iconMap = {
  'clear-day': '☀️',
  'clear-night': '🌙',
  'partly-cloudy-day': '⛅',
  'partly-cloudy-night': '🌤️',
  'cloudy': '☁️',
  'fog': '🌫️',
  'wind': '💨',
  'rain': '🌧️',
  'drizzle': '🌦️',
  'showers-day': '🌦️',
  'showers-night': '🌧️',
  'thunder-rain': '⛈️',
  'thunder-showers-day': '⛈️',
  'thunder-showers-night': '⛈️',
  'snow': '❄️',
  'snow-showers-day': '🌨️',
  'snow-showers-night': '🌨️',
  'sleet': '🌨️',
  'hail': '🌨️',
};

export function getIcon(icon) {
  return iconMap[icon] || '🌡️';
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function fmtDate(str) {
  const d = new Date(str + 'T12:00:00');
  return DAYS[d.getDay()];
}

export function fmtTime(str) {
  if (!str) return '--';
  const parts = str.split(':');
  let h = parseInt(parts[0]);
  const m = parts[1];
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

export function sunProgress(sunrise, sunset) {
  if (!sunrise || !sunset) return 50;
  const now = new Date();
  const toMin = (s) => {
    const p = s.split(':');
    return parseInt(p[0]) * 60 + parseInt(p[1]);
  };
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const rise = toMin(sunrise);
  const set = toMin(sunset);
  if (nowMin <= rise) return 0;
  if (nowMin >= set) return 100;
  return Math.round(((nowMin - rise) / (set - rise)) * 100);
}

export function uvLabel(uv) {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}
