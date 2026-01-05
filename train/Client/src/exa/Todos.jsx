import React from "react";
import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
function Todos() {
  const [items, setItems] = useState([
    { id: 1, name: "durga", hobbies: "reading", checked: false },
  ]);
  const [edit, setEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [newItems, setNewItems] = useState({ name: "", hobbies: "" });

  const handleChange = (e) => {
    if (e.target == "") {
      return;
    }
    const { name, value } = e.target;
    setNewItems((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(newItems.name=="" || newItems.hobbies==""){
        return null
    }
  else{
    if(edit){
        
        const editItems=items.map((item)=>{return item.id===currentId?{...item,name:newItems.name,hobbies:newItems.hobbies}:item})
        console.log(editItems);
        setItems(editItems);
        setEdit(false);
        setCurrentId(null)
        setNewItems({ name: "", hobbies: "" })
        return;
    }
    else{
       setItems([...items,{id:items.length+1,name:newItems.name,hobbies:newItems.hobbies,checked:false},])
       setNewItems({ name: "", hobbies: "" })
    }}
  };
   const handleChecked = (id) => {
   
    const editItems=items.map((item)=>{return item.id===id?{...item,checked:!item.checked}:item})

setItems(editItems)

    
  };

 const onHandleUpdate = (id) => {
   
    const editItems=items.find((item)=>item.id==id)

    setNewItems(editItems)

    setEdit(true)
    setCurrentId(id)
  };
   const onHandleDelete= (id) => {
   
    const editItems=items.filter((item)=>item.id!=id)

    setItems(editItems)

  };


  return (
    <div>
      <input
        type="text"
        name="name"
        value={newItems.name}
        onChange={handleChange}
        placeholder="enter the name"
        className="border rounded border-black p-3 m-2"
      />

      <input
        type="text"
        name="hobbies"
        value={newItems.hobbies}
        onChange={handleChange}
        placeholder="enter the hobbies"
        className="border rounded border-black p-3 m-2"
      />

      <button
        type="button"
        onClick={handleSubmit}
        className="bg-gray-500 p-3 border border-black rounded w-48"
      >
        {edit ? "EDIT" : "ADD"}
      </button>
      <div className="flex justify-center">
        <ul className="flex flex-col">
          {items &&
            items.map((item, index) => {
              return (
                <li
                  className="flex justify-center items-center text-2xl"
                  key={index}
                  id={item.id}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    className="mr-2"
                    onChange={()=>handleChecked(item.id)}
                  />
                  <span className="font-bold mr-2">{item.name}</span> 
                  <span className="font-semibold mr-2">{item.hobbies} </span>
                  <FaEdit onClick={()=>onHandleUpdate(item.id)} className="cursor-pointer text-green-900" />
                  <MdDelete onClick={()=>onHandleDelete(item.id)} className="cursor-pointer text-red-900" />
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
}

export default Todos;
