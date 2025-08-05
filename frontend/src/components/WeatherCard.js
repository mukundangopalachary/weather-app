import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  const { main, weather, name, wind, sys } = data;
  const iconCode = weather[0].icon;
  const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>
      <img src={iconUrl} alt={weather[0].description} />
      <h3>{weather[0].main} ({weather[0].description})</h3>
      <p><strong>Temperature:</strong> {main.temp}°C</p>
      <p><strong>Feels Like:</strong> {main.feels_like}°C</p>
      <p><strong>Humidity:</strong> {main.humidity}%</p>
      <p><strong>Wind Speed:</strong> {wind.speed} m/s</p>
    </div>
  );
};

export default WeatherCard;
