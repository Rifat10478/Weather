import { useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";

import useWeather from "./hooks/useWeather";
import useForecast from "./hooks/useForecast";

import { getLocationWeather } from "./api/weatherApi";

function App() {
  const [city, setCity] = useState("");
  const [unit, setUnit] = useState("");

  // Current Weather
  const {
    data: weather,
    isLoading,
    error,
  } = useWeather(city, unit);

  // 5-Day Forecast
  const { data: forecast } = useForecast(city, unit);

  // Current Location
  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const data = await getLocationWeather(
          position.coords.latitude,
          position.coords.longitude,
          unit
        );

        setCity(data.name);
      },
      () => {
        alert("Location permission denied.");
      }
    );
  };

  return (
    <div className="min-h-screen bg-blue-100 flex justify-center items-center p-6">

      <div className="w-full max-w-4xl bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-5xl font-bold text-center">
          🌦 Weather Watch
        </h1>

        <p className="text-center mt-2 text-gray-600">
          Search any city and view current weather
        </p>

        {/* Search Bar */}
        <div className="mt-8 ">
          <SearchBar onSearch={setCity} />
        </div>

        {/* Current Location Button */}
        <div className="text-center mt-5">
          <button
            onClick={getCurrentLocation}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl transition "
          >
           Use My Location
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex justify-center gap-3 mt-6">

          <button
            onClick={() => setUnit("metric")}
            className={`px-5 py-2 rounded-xl ${
              unit === "metric"
                ? "bg-blue-600"
                : "bg-gray-600"
            }`}
          >
            °C
          </button>

          <button
            onClick={() => setUnit("imperial")}
            className={`px-5 py-2 rounded-xl ${
              unit === "imperial"
                ? "bg-blue-600"
                : "bg-gray-600"
            }`}
          >
            °F
          </button>

        </div>

        {/* Loading */}
        {isLoading && (
          <div className="text-center py-10">
            <div className="h-12 w-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>

            <p className="mt-4">
              Loading Weather...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 text-center mt-6">
            {error.message}
          </div>
        )}

        {/* Weather Card */}
        {weather && (
          <div className="mt-8">
            <WeatherCard
              weather={weather}
              unit={unit}
            />
          </div>
        )}

        {/* Forecast */}
        {forecast && (
          <ForecastCard
            forecast={forecast}
            unit={unit}
          />
        )}

      </div>

    </div>
  );
}

export default App;