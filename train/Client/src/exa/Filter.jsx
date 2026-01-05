import React, { useEffect, useState } from 'react'

function Filter() {
const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Tablet" },
  { id: 3, name: "Phone" },
];
const [filtered,setFiltered]=useState(products)

const handleChange=(e)=>{
const text=e.target.value.toLowerCase();
    const data=filtered.filter((item)=>{
        return item.name.toLowerCase().includes(text)
              })
    setFiltered(data)
}
  return (
    <div>
        <input type="text" placeholder='type' className='border-black border rounded  p-2' onChange={handleChange}/>
        <ul>
            {
                filtered.map((item,index)=>{
                    return <li key={index} id={item.id}>{item.name}</li>
                })
            }
        </ul>
    </div>
  )
}

export default Filter





