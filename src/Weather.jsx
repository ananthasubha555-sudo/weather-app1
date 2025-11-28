import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaCloud,
  FaCloudSun,
  FaInfoCircle,
  FaSearch,
  FaTemperatureHigh,
  FaWind,
} from "react-icons/fa";
import { FaDroplet } from "react-icons/fa6";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "cf3a5d7de40e39842db481729c9a9f28"; // your API key

  // -----------------------------------
  // 🔥 Auto detect location on load
  // -----------------------------------
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(success, fail);
    }
  }, []);

  const success = async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      setData(res.data);
      setError("");
    } catch (err) {
      setError("Unable to detect location weather");
    }
    setLoading(false);
  };

  const fail = () => {
    setError("Location permission denied");
  };

  // -----------------------------------
  // 🔍 Manual search weather
  // -----------------------------------
  const getWeather = async () => {
    if (city === "") return;

    setLoading(true);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setData(res.data);
      setError("");
    } catch (err) {
      setError("City not found");
      setData(null);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex flex-col items-center p-6 mt-4 rounded-lg shadow-white"
      style={{
        backgroundImage:
        "url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=1600&q=80')"
      }}>

      <h1 className="text-4xl font-extrabold text-black drop-shadow-lg flex items-center justify-center gap-3 mb-6 animate-pulse">
  <FaCloudSun className="text-blue-500 animate-pulse" />
  Weather Forecast
</h1>


      {/* Input box + button */}
      <div className="flex justify-center gap-4 mb-6 mt-5">

  {/* Input + icon */}
  <div className="relative w-80">
    <FaSearch 
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
      onClick={getWeather}
    />

    <input
      type="text"
      placeholder="Enter city name"
      className="w-full p-2 pl-10 border rounded-lg text-center"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  </div>

  {/* Search button */}
  <button
    onClick={getWeather}
    className="bg-blue-600 text-white flex items-center gap-2 py-2 px-4 rounded-lg"
  >
    Search
  </button>

</div>


      {/* Error */}
      {error && (
        <p className="text-red-600 text-center font-semibold mb-4 animate-bounce">
          {error}
        </p>
      )}

      {/* Loading */}
      {loading && (
        <p className="text-center text-xl font-bold animate-ping">Loading...</p>
      )}

      {/* Weather data */}
      {data && !loading && (
        <div className="text-center animate-[fadeUp_0.8s_ease] space-y-4">

          <h3 className="text-2xl font-semibold">{data.name}</h3>

          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="weather icon"
            className="mx-auto"
          />

          <p className="text-2xl font-bold flex justify-center items-center gap-3">
            <FaTemperatureHigh /> Temperature: {data.main.temp}°C
          </p>

          <p className="text-2xl font-bold flex justify-center items-center gap-3">
            <FaCloud /> Weather: {data.weather[0].main}
          </p>

          <p className="flex justify-center items-center gap-3 text-lg font-bold">
            <FaInfoCircle /> Description: {data.weather[0].description}
          </p>

          <div className="space-y-3 text-lg">
            <p className="flex justify-center items-center gap-3">
              <FaDroplet /> Humidity: {data.main.humidity}%
            </p>

            <p className="flex justify-center items-center gap-3">
              <FaWind /> Wind: {data.wind.speed} km/h
            </p>
          </div>

        </div>
      )}
    </div>
  );
}
