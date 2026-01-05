// 1️⃣3️⃣ Weather App (Fetch API)

// Requirements:

// Input city

// Fetch weather

// Show temp, humidity, icon

// Concepts Tested: fetch, rendering, error handling.

// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

import axios from "axios";
import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";

import clearSky from "../assets/clear-sky.png"
import mistIcon from "../assets/mistIcon.jpg"
import cloudy from "../assets/clody.png"
import rainy_icon from "../assets/rainy_icon.png"
import thunder_icon from "../assets/thunder_icon.png"
import snowIcon from "../assets/snow_icon.png"
import humidity from "../assets/humidity.png"


function Weather() {
  const [city, setCity] = useState("bangalore");
  const [error, setError] = useState("");
  const [result,setResult] =useState({});
     const [searchCity,setSearchCity] =useState("");
  const allIcons={"01d":clearSky,
    "01n":clearSky,
    "02d":cloudy,
    "02n":cloudy,
    "03d":cloudy,
    "03n":cloudy,
    "04d":cloudy,
    "04n":cloudy,
    "09d": rainy_icon,
    "09n": rainy_icon,
    "10d": rainy_icon,
    "10n": rainy_icon,
    "11d": thunder_icon,
    "11n":thunder_icon,
    "13d":snowIcon,
    "13n":snowIcon,
    "50d":mistIcon,
    "50n":mistIcon
  }


  const search = async () => {
     if (!city.trim()) return; 

       setError("");

    try {
      const fetchData = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${
          import.meta.env.VITE_APP_KEY
        }`
      );
      console.log(fetchData.data);
      const icon=allIcons[fetchData.data.weather[0].icon]
     
      
      setResult({
        country:fetchData.data.sys.country,
        location:fetchData.data.name,
        temprature:(fetchData.data.main.temp - 273.15).toFixed(1),
        humidity:fetchData.data.main.humidity,
        windSpeed:fetchData.data.wind.speed,
        lat:fetchData.data.coord.lat,
        lon:fetchData.data.coord.lon,
        icon:icon
      })
    } catch (error) {
      setError("City not found. Try again!");
    }
  };

  useEffect(() => {
    search();
  }, [city]);

  const handleChange=(e)=>{

    if(e.key=="Enter"){
      if (searchCity.trim() !== "")  setCity(searchCity)
    }
  }

  return (
    <div className="flex flex-col justify-center items-center p-2 bg-emerald-900 h-screen">
      <div className="flex flex-col items-center gap-16 border border-white h-[500px] w-[400px] rounded p-2">
        <div className="flex flex-row w-full">
          <input
            type="text"
            placeholder="search city"
            className="p-2 w-full bg-transparent border outline-none border-white placeholder:text-xl text-white rounded"
            onKeyDown={(e)=>handleChange(e)}
            onChange={(e)=>setSearchCity(e.target.value)}
          />
          <CiSearch className="w-20 h-8 mt-1 text-white" onClick={()=>setCity(searchCity)} />
        </div>
        {/* Error */}
        {error && <p className="text-red-400 text-xl">{error}</p>}
        <div>
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-row items-center p-0 m-0 gap-2">
              <p className="text-lg text-orange-400">{result.temprature}°C </p>
              <img src={result.icon}className="w-24 h-24 rounded" />
              </div>
                 <h2 className="text-orange-500 text-3xl p-0 m-0">{result.location}</h2>     
                 <h2 className="text-sky-200 text-2xl pt-2">{result.country}</h2>
        </div>
          <div className="flex flex-row gap-40 text-sky-200 text-lg">
               <div className="flex flex-col justify-center items-center"><span className="text-orange-500">latitude</span><span>{result.lat}</span></div> 
                <div className="flex flex-col justify-center items-center"><span className="text-orange-500">longtitude</span><span>{result.lon}</span></div>
            </div>
            <div className="flex flex-row gap-40 mt-8 mb-0 text-sky-200 text-lg">
              <div className="flex flex-col justify-center items-center"><span className="text-orange-500 flex flex-row justify-center items-center  gap-2">Humidity <img className="w-6 h-6" src={humidity} /></span><span>{result.humidity}</span></div> 
                <div className="flex flex-col justify-center items-center"><span className="text-orange-500">WindSpeed</span><span>{result.windSpeed}</span></div>
            </div>
            </div>
      </div>
    </div>
  );
}

export default Weather;
