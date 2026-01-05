// 1️⃣2️⃣ Tabs Component (Reusable)

// Requirements:

// Clicking a tab shows its content

// Support dynamic tab data

// Concepts Tested: children props, component design.


import React, { useState } from 'react'
// import { FaChevronUp } from "react-icons/fa";
// import { FaChevronDown } from "react-icons/fa";

const tabs = [
  { id: "home", label: "Home", content: "Welcome to the Home tab!" },
  { id: "profile", label: "Profile", content: "This is your Profile." },
  { id: "settings", label: "Settings", content: "Adjust your Settings here." },
];

function TabContent() {

    const [selectIndex,setSelectIndex] =useState("home")
    const activeContent=tabs.find((tab)=>tab.id==selectIndex)?.content

  return (
    <div className='flex flex-col justify-center items-center'>
          <div className=''> <h1>Tabs Content</h1></div>
          <div>
            {
                tabs && tabs.map((tab,i)=>{
                   return <button className='bg-gray-600 p-2 rounded m-4 cursor-pointer'  onClick={()=>setSelectIndex(tab.id)}>{tab.label}</button>
                })
            }
          </div>
          <div>{
            activeContent
            }</div>
    </div>
  )
}

export default TabContent




