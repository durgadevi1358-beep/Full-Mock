import { useState,useEffect } from 'react'

import axios from "axios"
// 9916a772f30a4127807c988fddcc1432
function App() {

  const [countries,setCountries] =useState("")
  const [singlecountry,setSingleCountry] =useState("")
   const [cities,setCities] =useState(null)
    const [singleCity,setSingleCity] =useState("")
     const [submit,setSubmit] =useState(false)

useEffect(()=>{
  const fetchdata=async()=>{    
    try {
      const res=await axios.get("https://countriesnow.space/api/v0.1/countries");
      setCountries(res.data.data)
    } catch (error) {
      console.log(error.message); 
    }
  }
fetchdata()
},[])

function fetchCities(country){

  setSubmit(false)
  setSingleCity(null)
  setSingleCountry(country)

  const city=countries.find((data)=>data.country===country)

  setCities(city.cities)
  console.log(city);
  

}

function handleClick(){

  if(singlecountry && singleCity){
setSubmit(true)
  }


}




  return (
    <>
      <div className="p-2 flex justify-center items-center bg-black">
        <div className='text-center flex flex-col justify-center items-center'>
           Show the Country and city
        </div>
        <div className='p-5 m-2 flex '>
          {countries && <select onChange={(e)=>fetchCities(e.target.value)}  >
                <option  disabled selected hidden className='text-6xl'>Select Country</option>
                {
                 countries.map((country,i)=>{
                    return <option value={country.country} key={i}>{country.country}</option>
                  })
                }
           </select>}

           {
           cities &&  <select onChange={(e)=>setSingleCity(e.target.value)} value={singleCity}>
            <option  disabled selected hidden className='text-6xl'>Select City</option>
            {cities.map((city)=>{
                 return <option key={city} value={city}>{city}</option>
            })}
            </select>
           }
           <button onClick={handleClick}>Submit</button>

           {
            submit && (<h2>
              your country is {singlecountry} and your city is {singleCity}
            </h2>)
           }
        </div>
       </div>
    </>
  )
}

export default App
