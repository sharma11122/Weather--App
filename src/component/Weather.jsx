import React from "react";
import "./Weather.css";
import { useState } from "react";
import { useEffect } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weatherAPIData, setData] = useState(null);

  const apikey = import.meta.env.VITE_WEATHER_API_KEY;
  const weatherAPI = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

  const getAPIData = async () => {
    if (!city) {
      alert("Enter a City");
      return;
    }

    try {
      const res = await fetch(weatherAPI);
      const data = await res.json();

      if (data.cod === 200) {
        setData(data);
      } else {
        alert("City Not Found");
      }
    } catch (e) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong while fetching weather.");
    }
  };

  //    useEffect(()=>{
  //       getAPIData()
  //    },[])

  const handleAPIData = () => {
    getAPIData();
    setCity("");
  };

  return (
    <div className="main_container">
      <h1>Know Your City Weather ☁️☁️☁️</h1>

      <div className="card">
        <div className="search_input">
          <input
            type="text"
            name="city"
            placeholder="Enter Your City"
            value={city}
            onKeyDown={(e) => e.key === "Enter" && getAPIData()}
            onChange={(e) => {
              setCity(e.target.value);
            }}
          />
          <button onClick={handleAPIData}>🔍</button>
        </div>

        {weatherAPIData ? (
          <>
            <div className="weather_img">
              <img
                src={`https://openweathermap.org/img/wn/${weatherAPIData.weather[0].icon}@2x.png`}
                alt={weatherAPIData.weather[0].description}
              />
            </div>

            <div className="weather_desc">
              <h2>{weatherAPIData.main.temp.toFixed(1)}°C</h2>
              <p>{weatherAPIData.weather[0].main}</p>
              <h3>
                {weatherAPIData.name}, {weatherAPIData.sys.country}
              </h3>
            </div>

            <div className="weather_status">
              <div>
                <p>Humadity : {weatherAPIData.main.humidity}%</p>
                <p>Pressure : {weatherAPIData.main.pressure} hPa</p>
              </div>
              <div>
                <p>Wind: {weatherAPIData.wind.speed} m/s</p>
                <p>Feels Like: {weatherAPIData.main.feels_like.toFixed(1)}°C</p>
              </div>
            </div>
            <p id="author">
              Created by :{" "}
              <a href="https://github.com/sharma11122">Abhi SHarma</a>
            </p>
          </>
        ) : (
          <div className="empty_card">
            <p>Enter a city to see the weather 🌤️</p>
            <p>☁️ Your weather will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
