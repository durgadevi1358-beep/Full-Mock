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
import ListCheck from './ListCheck'

const itemList =[{id:1,name:"Durga"},{id:2,name:"Babu"},
    {id:3,name:"Geetha"},
    {id:4,name:"Soumiya"}
]


function CheckBox() {
  return (
    <div>
        <ListCheck itemList={itemList}/>
    </div>
  )
}

export default CheckBox

