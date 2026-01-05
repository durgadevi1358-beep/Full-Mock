import React, { useEffect,useState } from 'react'
import axios from 'axios'
function FirebaseLists() {
    const [store,setStore]=useState([])

    useEffect(()=>{

        const fetchMessages=async()=>{

            const response=await axios.get("https://practicepro-23cf5-default-rtdb.asia-southeast1.firebasedatabase.app/message.json")


            let messageList=[];

            for(let messageId in response.data){
                messageList.push(response.data[messageId])
            }
            console.log(messageList);
            messageList.reverse()

            setStore(messageList)
            

        }

        fetchMessages()

    },[])

  return (
    <>
    
    </>
  )
}

export default FirebaseLists