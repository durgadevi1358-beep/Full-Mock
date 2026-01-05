import React, { useState } from "react";
import './Chips.css'
function ChipsInput()  {

  
  const [chips, setChips] = useState([]);

  const [items, setItems] = useState();

  function handleSubmit(e) {
    
    if (e.key === "Enter") {
      if (items.trim().length !== 0  ) {
        const id=Date.now();
      setChips(prev=>([...prev,{chips:items,id:id}]));
     
        setItems("")   
  
    }
    else{
        return null
    }


}

function handleDelete(id){
    console.log(id);
    
    const updateChips=chips.filter(chip=>chip.id!==id)

    setChips(updateChips)
}

  return (
    <div className='main-container'>
      <h2>Chips Input</h2>
      <input
        type="text"
        value={items}
        placeholder="Type a chip and press tag"
        className="input"
        onChange={(e) => setItems(e.target.value)}
        onKeyDown={(e)=>handleSubmit(e)}
      />
      <ul className="ul">
      {
        chips && chips.map((chip,index) => {
          return <li className="" key={index} >{chip.chips}<button className="delete" onClick={()=>handleDelete(chip.id)}>X</button>
          </li>
        })   
      }
      </ul>
    </div>
  );
}
}

export default ChipsInput;