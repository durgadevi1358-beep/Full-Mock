import React, { useState } from 'react'
import CountBtn from './CountBtn'

function Count() {
    const [count,setCount]=useState(0)
  return (
    <>
    <div>
       {count}
    </div>
    <CountBtn setCount={setCount} />
    </>
  )
}

export default Count


