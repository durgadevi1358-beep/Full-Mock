
import React, { useState } from 'react'

function ListCheck({itemList}) {

const [selectAll,setSelectAll] =useState(false);
const [selectedItems,setSelectedItems] =useState({});

function handleSelectAll(){
    const updateStatus=!selectAll;

    const updatedSelection={}

    itemList.forEach((item)=>{
         updatedSelection[item.id]=updateStatus;
    })
     setSelectedItems(updatedSelection);
     setSelectAll(updateStatus)
}

function handleSelectedItems(id){

    setSelectedItems((prev)=>{
        const updated={...prev, [id] : !prev[id]}
        const allChecked=Object.values(updated).every(val =>val)
        setSelectAll(allChecked)
        return updated;
    })

}

  return (
    <div>
        <input type='checkbox' checked={selectAll} name='selectAll' onChange={handleSelectAll} />
        <label>Select All</label>
        <div>
            <ul>
            {
                itemList && itemList.map((item)=>{
                    return <li key={item.id} className=''>
                          <input type='checkbox' checked={selectedItems[item.id]} onChange={()=>handleSelectedItems(item.id)} />
                          <span>{item.name}</span>
                    </li>
                })
            }
            </ul>
        </div>
    </div>
  )
}

export default ListCheck




