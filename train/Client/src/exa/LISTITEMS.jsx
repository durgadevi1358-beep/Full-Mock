import React, { useEffect, useState } from "react";

function LISTITEMS({ items }) {
  const [selectAll, setSelectAll] = useState(false);
  const [selectItems, setSelectItems] = useState({});

  useEffect(() => {
    const initialState = {};
    const checkItems = items.map((item) => {
      return (initialState[item.id] = false);
    });

    setSelectItems(checkItems);
  }, [items]);

  const handleChangeItems = (id) => {

      setSelectItems(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      const allChecked = Object.values(updated).every(val => val);
      setSelectAll(allChecked);
      return updated;
    });
  };  
  
    const handleChangeSelectAll=()=>{
      const newSelectAll=!selectAll

      const checkedSelection={}

      items.forEach((item)=>{
        checkedSelection[item.id]=newSelectAll
      })

      setSelectItems(checkedSelection)    
       setSelectAll(newSelectAll)
    }

  return (
    <>
      <div className="w-full flex justify-center items-center">
        <form
          action=""
          className="flex flex-col items-center justify-center border rounded shadow-2xl p-5 w-80"
        >
          <div className="text-xl mb-3 items-start">
            <input type="checkbox" id="all" checked={selectAll} onChange={handleChangeSelectAll} />{" "}
            <label htmlFor="all">select all</label>
          </div>
          <ul className="w-full flex  flex-col items-center pl-5 justify-center rounded">
            {items.map((item, index) => {
              return (
                <li key={index} style={{ backgroundColor: selectItems[item.id]? "gray" :''}} className="m-2 w-full flex p-2 rounded"  >
                  <input
                    type="checkbox"
                    id={item.id}
                    checked={selectItems[item.id] || false}
                    onChange={() => handleChangeItems(item.id)}
                  />{" "}
                   <label htmlFor={item.id} className="ml-1">{item.name}</label>
                </li>
              );
            })}
          </ul>
        </form>
      </div>
    </>
  );
}

export default LISTITEMS;
