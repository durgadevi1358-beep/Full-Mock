import React from 'react'
import wind from "../assets/wind.png"
import humidity from "../assets/humidity_icon.png"
import { PiWindFill } from "react-icons/pi";
import { BsWater } from "react-icons/bs";

function WeatherCard({weatherData}) {

console.log(weatherData.temperature);

    
  return (
    <> 
       <div className='m-2 flex flex-col '>
            <div className='text-center flex flex-col items-center justify-center '>
                <img className='rounded-full w-20 h-20' src={weatherData.icon} alt='icon'/>
            <h6 className=' text-3xl'>{weatherData.temperature}<sup>o</sup>c</h6>
             <h4 className='text-emerald-800 text-3xl'>{weatherData.cityName}</h4>
             <p className=' text-3xl'>{weatherData.nation}</p>
             </div>
             <div className='flex flex-row justify-center gap-5 items-center'>
                <div className='flex flex-col justify-center items-center'>
                    <span className='text-emerald-800 font-semibold' >Latitude</span>
                    <span className=' font-medium'>{weatherData.lat}</span>
                    </div>
                <div className='flex flex-col justify-center items-center'>
                    <span className='text-emerald-800 font-semibold' >Longtitude</span>
                    <span className='font-medium'>{weatherData.lon}</span></div>
             </div>
             <div className="flex flex-row justify-between mt-4" >
                <div className='font-semibold text-2xl text-center'>
                  <BsWater className='text-4xl text-emerald-800 inline-flex mr-2 '/>{weatherData.humidity}%
                    {/* <img src={humidity} className='rounded-full bg-red-400 w-12 h-12' alt='humidity'/> */}
                  <p className='font-semibold text-base'>Humidity</p></div>
                <div className=' font-semibold text-2xl text-center'>
                     {/* <img src={wind} className=' rounded-full bg-transparent  w-12 h-12' alt='wind'/> */}
                      <PiWindFill className='text-4xl text-emerald-800  inline-flex mr-2 '/>{weatherData.windSpeed} km/h
                   <p className='font-semibold text-base'>Wind Speed</p></div>
             </div>
       
       </div>
    </>
  )
}

export default WeatherCard