// Create a React component that displays a list of items with checkboxes. When a checkbox is
// checked, the corresponding item should be highlighted in the list. The component should also
// have a "Select All" checkbox that checks all the items in the list when clicked. Implement this
// feature using React Hooks and conditional rendering. You can use CSS to style the component
// as needed. The entire implementation should be done in a single file.
// The component should receive the list of items as a prop from its parent component. The list
// of items is an array of objects, where each object has a "name" and an "id" property.
// Please provide the implementation of the React component that meets the above
// requirements.

import React, { useState } from 'react'

function Check() {

const items=[{id:1,name:"durka"},{id:2,name:"soumiya"},{id:3,name:"geetha"}]

const [selectAll,setSelectAll]=useState(false)

const [selectedItems,setSelectedItems]=useState({})

function selectedAll(){
    let newSelectAll=!selectAll

let updatedSelections={}

items.forEach((item)=>{

    updatedSelections[item.id]=newSelectAll
})
console.log(updatedSelections);

setSelectedItems(updatedSelections)
setSelectAll(newSelectAll)
}
function selectedItemscheck(id){

    setSelectedItems((prev)=>{
 const updated={...prev,[id]:!prev[id]}
 const allChecked=Object.values(updated).every(val=>val)
 setSelectAll(allChecked)
 return updated
    })


}

  return (
    <div>
        <input type='checkbox' checked={selectAll} onChange={selectedAll}/> Select All
        <ul>
        {items.map((item,index)=>{
            return<li key={index} id={item.id} style={{backgroundColor:selectedItems[item.id]?"black":"white" , color:selectedItems[item.id]?"white" :"black", padding:"8px",margin:"10px"}}>
                <input type='checkbox' checked={selectedItems[item.id] || false} onChange={()=>selectedItemscheck(item.id)}  /> <span>{item.name}</span>
            </li>            
        })}
        </ul>
    </div>
  )
}

export default Check



