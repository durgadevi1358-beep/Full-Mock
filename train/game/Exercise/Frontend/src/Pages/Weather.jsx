import React, { useEffect } from "react";
import Search from "./Search";
import { useState } from "react";
import Header from "./Header";
import axios from "axios";
import {toast} from "react-toastify";
import snow from "../assets/snow.png"
import clear from "../assets/clear.png"
import cloudies from "../assets/cloudies.png"
import drizzle from "../assets/drizzle.png"
import rain from "../assets/rain.png"
import thunder from "../assets/thund.png"

import WeatherCard from "./WeatherCard";

function Weather() {
  const [search, setSearch] = useState("Bangalore");
  const [weatherData, setWeatherData] = useState(false);
  const [city, setCity] = useState("Bangalore");
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
   

  const API_URL = "fa4af800502ca276b77d38ee87900969";

  const allIcons={
    "01d":clear,
    "01n":clear,
    "02d":cloudies,
    "02n":cloudies,
    "03d":cloudies,
    "03n":cloudies,
    "04d":drizzle,
    "04n":drizzle,
    "09d":rain,
    "09n":rain,
    "10d":rain,
    "10n":rain,
    "11d":thunder,
    "11n":thunder,
    "13d":snow,
    "13n":snow,
  }

  const searchRequest = async (city) => {
    
    setLoading(true);
    try {
      setLoading(true);
      const result = await axios(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_URL}`
      );

console.log(result);

      if(!result) {
        console.log("city not found");
        toast.error("City Not Found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }
console.log(allIcons[result.data.weather[0].icon]);

      const icon=allIcons[result.data.weather[0].icon]

      setWeatherData({temperature:Math.floor(result.data.main.temp),
        cityName :result.data.name,
        nation:result.data.sys.country,
      humidity:result.data.main.humidity,  
      windSpeed:result.data.wind.speed,
     lat:result.data.coord.lat,
    lon:result.data.coord.lon ,icon:icon   });
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  function handleChange(e) {
    setSearch(e.target.value);
  }

  function handleInput(e) {
    if (e.key == "Enter") {
      if (search !== "") {
        setCity(search);
        searchRequest(city);
      }
    }
  }

  function handleClick() {
    if (search !== "") {
      setCity(search);
      searchRequest(city);
    }
  }

  useEffect(() => {
    searchRequest(city);
  }, [city]);

  return (
    <>
      <div className="bg-red-200 w-svw flex flex-col justify-center items-center h-lvh">
        <div className="bg-red-400 p-4 rounded w-2/5">
          <Header />
          <Search
            search={search}
            setSearch={setSearch}
            handleChange={handleChange}
            handleInput={handleInput}
            handleClick={handleClick}
          />
          {loading &&<div> Loading... </div>}
          {cityNotFound &&<div> City Not Found </div>}
          {!loading && !cityNotFound && <WeatherCard weatherData={weatherData}/>}
        </div>
      </div>
    </>
  );
}

export default Weather;
