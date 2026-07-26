const BASE_URL = "https://api.openweathermap.org/data/2.5";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Current Weather
export async function getWeather(city, unit = "metric") {

  const response = await fetch(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return response.json();
}

// 5 Day Forecast

export async function getForecast(city, unit = "metric") {

  const response = await fetch(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
  );

  if (!response.ok) {
    throw new Error("Forecast not found");
  }

  return response.json();
}

// Current Location Weather

export async function getLocationWeather(lat, lon, unit = "metric") {

  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
  );

  if (!response.ok) {
    throw new Error("Location Error");
  }

  return response.json();
}


// 5-Day Forecast by Location
export async function getLocationForecast(lat, lon, unit = "metric") {
  const response = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
  );

  if (!response.ok) {
    throw new Error("Forecast Error");
  }

  return response.json();
}