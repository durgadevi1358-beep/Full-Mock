// Create a React component that displays a list of items with checkboxes. When a checkbox is
// checked, the corresponding item should be highlighted in the list. The component should also
// have a "Select All" checkbox that checks all the items in the list when clicked. Implement this
// feature using React Hooks and conditional rendering. You can use CSS to style the component
// as needed. The entire implementation should be done in a single file.
// The component should receive the list of items as a prop from its parent component. The list
// of items is an array of objects, where each object has a "name" and an "id" property.
// Please provide the implementation of the React component that meets the above
// requirements.





// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'


// import { useState } from 'react'

// const data=[{
//   id:1,
//   name:"Durga"
// },
// {
//   id:2,
//   name:"babu"
// },{
//   id:3,
//   name:"sara"
// },{
//   id:4,
//   name:"sasi"
// },{
//   id:5,
//   name:"geetha"
// }
// ]




// function App() {

//  const [items,setItems]=useState(data)
// const [checked,setChecked]=useState(false)
//  function onHandle(id){
 
// const check=items.map((item)=>{
//   return item.id==id




//  })

// if(check){
//   setChecked(true)
// }
// }

//   return (

//     <>
//       <div>
//         <form>
           
//             <ul>
//           {
//             items.map((item,index)=>{
          
//               return <li style={{display:"flex"}} id={item.id} key={index}><input type='checkbox' value={checked?style={{`bac`}}:""} onClick={ ()=>onHandle(item.id)} /> <span>{item.name}</span> </li> 
             
//             })
//           }
//            </ul>
//         </form>
//       </div>
//     </>
//   )
// }

// export default App



import React from 'react';
import New from './new';

const App = () => {
  const itemList = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' },
    { id: 3, name: 'Item C' },
    { id: 4, name: 'Item D' },
  ];

  return (
    <div>
      <h2>Checklist</h2>
      <New items={itemList} />
    </div>
  );
};

export default App;


