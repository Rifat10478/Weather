function WeatherCard({ weather, unit }) {

  return (

    <div className="bg-white/10 rounded-3xl p-6 shadow-xl">

      <h2 className="text-3xl font-bold">

        📍 {weather.name}

      </h2>

      <div className="flex items-center mt-5">

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather"
        />

        <div>

          <h1 className="text-5xl font-bold">

            {Math.round(weather.main.temp)}
            {unit === "metric" ? "°C" : "°F"}

          </h1>

          <p className="text-xl capitalize">

            {weather.weather[0].description}

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-white/10 p-4 rounded-xl">

          <h3>Humidity</h3>

          <p className="text-2xl font-bold">

            {weather.main.humidity}%

          </p>

        </div>

        <div className="bg-white/10 p-4 rounded-xl">

          <h3>Wind</h3>

          <p className="text-2xl font-bold">

            {weather.wind.speed} m/s

          </p>

        </div>

      </div>

    </div>

  );
}

export default WeatherCard;