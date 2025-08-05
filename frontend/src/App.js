import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar'; // Adjust path if needed
import WeatherCard from './components/WeatherCard';
import axios from 'axios';

const App = () => {
  const [city, setCity] = useState('Chennai');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city) return;

    axios
      .get(`http://localhost:3000/weather?city=${city}`)
      .then((res) => {
        setWeather(res.data);
        setError('');
      })
      .catch((err) => {
        setError('City not found or API error');
        setWeather(null);
      });
  }, [city]);

  return (
    <div>
      <Navbar onSearch={setCity} />
      {error && <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>}
      {weather ? <WeatherCard data={weather} /> : <h2 style={{ textAlign: 'center' }}>Loading...</h2>}
    </div>
  );
};

export default App;
