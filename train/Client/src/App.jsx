// You said:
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




import './App.css'

import LISTITEMS from "./LISTITEMS.jsx"

function App() {



//   let [selectAll,setSelectAll]=useState(false);

//   let [selectedItems,setSelectedItems]=useState({});

//   useState(()=>{
// const initialItems={};

// const checkItems =listItems.map((item)=>{
// return initialItems[item.id]=false
// })
// setSelectedItems(checkItems)
//   },[])


//   const handleCheckItems=(id)=>{

//     setSelectedItems((prev)=>{
//       // prev.map((p)=>p.id==id ? "" : id)
//       let checked={...prev,[id]:!prev[id]};
//         const allChecked=Object.values(checked).every(Boolean)
//         setSelectAll(allChecked)
//       return checked
//     })
//   }

//   const SelectAll=()=>{
//     let updatedSelectAll=!selectAll;
//     let checkedSelection={};
//     listItems.forEach((items)=>{
//      checkedSelection[items.id]=updatedSelectAll
//     })
//     setSelectedItems(checkedSelection)
//     setSelectAll(updatedSelectAll)
//   }

const listItems=[{
  id:1,
  name:"durga",
},{
  id:2,
  name:"raja",
},
{
  id:3,
  name:"babu",
},
{
  id:4,
  name:"sasi",
},
{
  id:5,
  name:"geetha",
}
]

  return (
    <>
      <div>
         <LISTITEMS  items={listItems}/>        
       </div>
    </>
  )
}

export default App
