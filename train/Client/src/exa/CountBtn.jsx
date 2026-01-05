import React from 'react'

function CountBtn({setCount}) {

function onAddFunction(){
 
    setCount((prev)=>{return prev+1})
}

  return (
    <div>
        <button type="button" onClick={onAddFunction}>add</button>
    </div>
  )
}

export default CountBtn






