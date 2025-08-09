import React, { useEffect, useState } from 'react';
import { OPEN_METEO_BASE } from '../api';
import Loader from './Loader';

export default function WeatherCard() {
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // get location (permission optional)
  useEffect(() => {
    if (!navigator.geolocation) {
      setCoords({ lat: 28.6139, lon: 77.209 }); // fallback: New Delhi
      return;
    }

    const onSuccess = (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
    const onError = () => setCoords({ lat: 28.6139, lon: 77.209 });

    navigator.geolocation.getCurrentPosition(onSuccess, onError, { timeout: 8000 });
  }, []);

  useEffect(() => {
    if (!coords) return;
    setLoading(true);
    setError(null);

    const url = `${OPEN_METEO_BASE}?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;

    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [coords]);

  if (loading) return <div className="card"><Loader /></div>;

  if (error)
    return (
      <div className="card">
        <div className="card-header">Weather</div>
        <div className="card-body">Error: {error}</div>
      </div>
    );

  const current = weather.current_weather;
  const daily = weather.daily || {};

  return (
    <div className="card weather-card">
      <div className="card-header">Weather</div>
      <div className="card-body">
        <div className="weather-top">
          <div className="temp">{Math.round(current.temperature)}°C</div>
          <div className="meta">Wind: {current.windspeed} km/h • Direction: {current.winddirection}°</div>
        </div>

        <div className="forecast">
          {daily.time && daily.time.slice(0, 5).map((t, i) => (
            <div className="day" key={t}>
              <div className="day-name">{new Date(t).toLocaleDateString(undefined, { weekday: 'short' })}</div>
              <div className="day-temp">{Math.round(daily.temperature_2m_max[i])}° / {Math.round(daily.temperature_2m_min[i])}°</div>
            </div>
          ))}
        </div>
      </div>
      <div className="card-footer">Powered by Open-Meteo</div>
    </div>
  );
}
