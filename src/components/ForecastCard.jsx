function ForecastCard({ forecast, unit }) {
  // Pick one forecast around midday for each day
  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-5">
        📅 5-Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecast.slice(0, 5).map((day) => (
          <div
            key={day.dt}
            className="bg-white/10 rounded-2xl p-4 text-center"
          >
            <p className="font-semibold">
              {new Date(day.dt_txt).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>

            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt=""
            />

            <p className="font-bold text-xl">
              {Math.round(day.main.temp)}
              {unit === "metric" ? "°C" : "°F"}
            </p>

            <p className="capitalize text-sm">
              {day.weather[0].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastCard;