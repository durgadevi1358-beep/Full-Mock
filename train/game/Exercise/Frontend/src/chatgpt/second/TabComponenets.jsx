import React, { useState } from 'react'

function TabComponenets() {

const [text,setText] =useState("")
const [head,setHead]=useState("")
    function handleChange(e){
        console.log(e.target.value);
        
        if(e.target.value=="home"){
          setText("Welcome! This is the Home tab content. Click the other tabs or use Left/Right arrow keys")
          setHead("Home")
        }
        else if(e.target.value=="profile"){
          setText("Profile details go here. You can render forms, lists, or anything you like")
          setHead("Profile")
        }else if(e.target.value=="settings"){
             setText("Adjust your preferences. This demonstrates a third tab without page reload")
             setHead("Settings")
        }
    }
  return (
    <div>
        
        <button className='m-2 p-2 rounded cursor-pointer border-2 border-gray-400 ' onClick={(e)=>{handleChange(e)}} value={"home"}>Home</button>
        <button className='m-2 p-2 rounded cursor-pointer border-2 border-gray-400 ' onClick={(e)=>{handleChange(e)}} value={"profile"}>Profile</button>
        <button className='m-2 p-2 rounded cursor-pointer border-2 border-gray-400 ' onClick={(e)=>{handleChange(e)}} value={"settings"}>Settings</button>
        <div>
           { text &&
           <div><h2>{head}</h2>
           <p>{text}</p></div>
           }
        </div>
        
    </div>
  )
}

export default TabComponenets