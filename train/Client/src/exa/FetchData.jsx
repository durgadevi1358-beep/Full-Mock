import React, { useEffect, useState } from 'react'
import axios from "axios"

function FetchData() {
 
const [userList,setUserList]=useState()

 useEffect(()=>{
const api=async()=>{
const res=await axios.get("https://jsonplaceholder.typicode.com/users")
console.log(res);
setUserList(res.data)
    }
api()
 },[])
 
    return (
    <div>
        <ul>
            {
              userList && userList.map((users,index)=>{
          return <li id={users.id} key={index}>{users.name}</li>
        })
    }
    </ul>
    </div>
  )
}

export default FetchData