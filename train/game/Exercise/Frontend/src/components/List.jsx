import React, { useEffect, useState } from "react";

import Items from "./Items";
import apiRequest from "./Api";
function List() {
  // const [items, setItems] = useState(JSON.parse(localStorage.getItem("Data"))||[]);

const API_URL="http://localhost:3200/items"
 const [items, setItems]=useState([])

  const [edit, setEdit] = useState(false);
    const [currId, setCurrId] = useState(null);
  const [newItems, setnewItems] = useState({ name: "", prof: "" });
  const [isError,setIsError]=useState(null)
  const[loading,setLoading]=useState(true);

useEffect(()=>{
  const fetchItems=async()=>{
   
try{
    const data=await fetch(API_URL);
      
      if(!data.ok){
    throw Error("Did not receive expected data")    
  }
    const info=await data.json()
     console.log(info);
    setItems(info)
    setIsError(null)
}catch(error){
  
  setIsError(error.message)
  console.log(error.message);
  
}finally{
  setLoading(false)
}
  }

  setTimeout(()=>{
 (async () =>await fetchItems())()
  },2000)
 

},[])

// useEffect(()=>{
//  localStorage.setItem("Data", JSON.stringify(items))
// ,[items]})


  function handleChange(e) {
    const { name, value } = e.target;
    setnewItems((prev) => ({ ...prev, [name]: value }));
  }
  async function handleClick(e) {
    e.preventDefault();
    
    if (newItems.name.length !== 0 && newItems.prof.length !== 0) {
      if (edit) {
            const editItems=items.map((item)=>{
          return item.id==currId?{...item,name:newItems.name,prof:newItems.prof}:item
        })

        setItems(editItems);
        const postObj=
         {
          method:"PATCH",
          headers:{
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newItems)
         }
        const reqURL=`${API_URL}/${currId}`
         const result=await apiRequest(reqURL,postObj);
   if(result){
          setIsError(result)
          console.log(result);
          
         }

        setnewItems({ name: "", prof: "" })
        setCurrId(null)
        setEdit(false)

      } else {
        let id=items.length? parseInt(items[items.length-1].id) + 1 :1;
        
        id=id.toString();  
          
          const addItems={
            id,
            name: newItems.name,
            prof: newItems.prof,
            checked: false
          }

       setItems((prev) => [
          ...prev,
         addItems
        ]);
    
         const postObj=
         {
          method:"POST",
          headers:{
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(addItems)
         }
         const result=await apiRequest(API_URL,postObj);

         if(result){
          setIsError(result)
          console.log(result);
          
         }
              setnewItems({ name: "", prof: "" });
           
      }
    }
  }

  async function handlechecked(id) {
    const newCheck = items.map((item) => {
      
      return item.id == id ? { ...item, checked: !item.checked } : item});

      const checkedItems=newCheck.filter((item)=>item.id==id)

    setItems(newCheck);

    
         const postObj=
         {
          method:"PATCH",
          headers:{
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({checked:checkedItems[0].checked})
         }
         const reqURL=`${API_URL}/${id}`
         const result=await apiRequest(reqURL,postObj);
         if(result){
          setIsError(result)
          console.log(result);
          
         }
   
  }


   async function handleEdit(id) {
   
      const newitem=items.find((item)=>item.id==id)

      setnewItems(newitem)

      setCurrId(id)
      setEdit(true)
  }
   
   async function handleDelete(id) {
    const newCheck = items.filter((item) => { return item.id !== id });

    setItems(newCheck);

     const postObj=
         {
          method:"DELETE"
         }
         const reqURL=`${API_URL}/${id}`
         const result=await apiRequest(reqURL,postObj);
         if(result){
          setIsError(result)
          console.log(result);
          
         }
   
  }


  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div className="mb-5">
          <input
            onChange={handleChange}
            value={newItems.name}
            className="border-black rounded text-lg border-2 m-2 p-2"
            type="text"
            name="name"
            placeholder="enter the name"
            required
          />
          <input
            onChange={handleChange}
            value={newItems.prof}
            className="border-black rounded text-lg border-2 m-2 p-2"
            type="text"
            name="prof"
            placeholder="enter the prof"
            required
          />
          <button
            onClick={handleClick}
            className="bg-black text-white p-2 rounded w-28 text-xl hover:bg-white hover:text-black hover:border-2 hover:border-black"
          >
            {edit ? "SAVE" : "ADD"}
          </button>
        </div>
        {loading && "Loading...."}
        {isError && <p className="text-red-900">{`Error: ${isError}`}</p>}
       {!isError&& !loading && <Items items={items} handlechecked={handlechecked} handleEdit={handleEdit} handleDelete={handleDelete}/>
}</div>
    </>
  );
}

export default List;
