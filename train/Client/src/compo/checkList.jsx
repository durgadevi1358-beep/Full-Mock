import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
function CheckList() {

const [items,SetItems]=useState([{id:1,name:"durga",flower:"lotus",checked:false},
    {id:2,name:"babu",flower:"rose",checked:false},
])

const[selectAll,setSelectAll]=useState(false)
const[selectedItems,setSelectItems]=useState({})
const [newItems,setNewItems]=useState({name:"",flower:""})
const [edit,setEdit]=useState(false)
const [currId,setCurrId]=useState(null)

const handleChange=(e)=>{
    
    const {name,value}=e.target
 
    setNewItems((prev=>({...prev,[name]:value})))
}
const onHandleUpdate=(id)=>{
    
    const data=items.find((item)=>id==item.id)
    setNewItems(data)
    setEdit(true)
    setCurrId(id)
   
}
const onHandleDelete=(id)=>{ 
    const data=items.filter((item)=>id!==item.id)
 SetItems(data)
}
const handleChecked=(id)=>{ 

   setSelectItems(prev=>{
    const updated={...prev,[id]:!prev[id]}
    const allChecked=Object.values(updated).every(val=>val)
    setSelectAll(allChecked)
    return updated
   })
 
}
const handleSelectAll=(e)=>{
    
let newSelectAll=!selectAll
let initialSelect={} 

items.forEach((item)=>{
    initialSelect[item.id]=newSelectAll
})
setSelectAll(newSelectAll)
 setSelectItems(initialSelect)   
}


const handleSubmit=(e)=>{
   e.preventDefault()

   if(newItems.name.length!==0 && newItems.flower.length!==0){

   if(edit){

        const newData=items.map((item)=>item.id==currId?{...item,name:newItems.name,flower:newItems.flower}:item)
        SetItems(newData);
        setCurrId(null)
        setEdit(false)
        setNewItems({name:"",flower:""})

   }
   else{
    SetItems((prev)=>([...prev,{id:items.length+1,name:newItems.name,flower:newItems.flower,checked:false}]))
    setNewItems({name:"",flower:""})
   }

}
}

  return (
    <div className='mt-5'>
        <form onSubmit={handleSubmit}>
            <input type='text' onChange={handleChange} placeholder='name' name="name" value={newItems.name} className='border p-2 mx-2 border-black'/>
            <input type='text' onChange={handleChange} placeholder='flower' name='flower' value={newItems.flower} className='border mx-2 p-2 border-black'/>
            <button type='submit' className={`${edit?"bg-green-600":"bg-yellow-400"} p-2 rounded`}>{edit?"SAVE":"ADD"}</button>
        </form>
        <div className='mt-5 rounded shadow-2xl border p-2 '>
            <input id="all" type='checkbox' checked={selectAll} onChange={handleSelectAll} /> <lable htmlFor="all">SelectAll</lable>
             <ul className=' p-2 m-1 flex flex-col'>
           {
            items?items.map((item,index)=>{
            return <li key={index} id={item.id} className={`${selectedItems[item.id]?"bg-gray-600":""} p-1 m-2 rounded flex items-center`}>
                     <input type='checkbox' id={item.id} onChange={()=>handleChecked(item.id)} checked={selectedItems[item.id] || false} />
                     <span className='mx-2'>{item.name}</span>
                     <span className='mx-2'>{item.flower}</span>
                      <FaEdit onClick={()=>onHandleUpdate(item.id)} className="cursor-pointer text-green-900" />
                      <MdDelete onClick={()=>onHandleDelete(item.id)} className="cursor-pointer text-red-900" />
             </li>
            }):null
           }
            </ul>
        </div>
    </div>
  )
}

export default CheckList



