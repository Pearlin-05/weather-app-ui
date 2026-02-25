import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `http://localhost:5000/weather?city=${city}`
      );

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setWeather(data);
      }

    } catch (err) {
      setError("Failed to fetch weather");
    }
  };

  return (
    <div className="app">
  <div className="weather-card">
    <h1>Weather App</h1>

    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>
    </div>

    {error && <p className="error">{error}</p>}

    {weather && (
      <div className="weather-info">
        <h2>
          {weather.location.name}
        </h2>

        <h3>{weather.current.temp_c}°C</h3>

        <p>{weather.current.condition.text}</p>

        <div className="details">
          <span>Humidity: {weather.current.humidity}%</span>
          <span>Wind: {weather.current.wind_kph} kph</span>
        </div>
      </div>
    )}
  </div>
</div>
  );
}

export default App;