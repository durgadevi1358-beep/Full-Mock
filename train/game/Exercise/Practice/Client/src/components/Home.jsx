import React, { useEffect, useState } from 'react'

import axios from "axios"

function Home() {

   const API_KEY="9916a772f30a4127807c988fddcc1432"

   const [category,setCategory]=useState("general")
    useEffect(()=>{
         
        const fetchingNews=async()=>{

            const news=await axios.get(`https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}&category=${category}`)

            console.log(news.data);
        }

        fetchingNews()
    },[])

  return (
    <div className='text-red-500 border-1 bg-green-500' >Home</div>
  )
}

export default Home








