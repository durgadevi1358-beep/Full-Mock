// 1️⃣5️⃣ Drag & Drop List Reordering

// Requirements:

// Drag list items to reorder

// Highlight drop area

// Save order in localStorage

// Concepts Tested: drag events, state update logic.


import React, { useEffect, useState } from "react";

function DragDropList() {
  const initialItems = ["React", "Node", "HTML", "CSS", "JavaScript"];

  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("drag-items")) || initialItems
  );

  const [dragIndex, setDragIndex] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("drag-items", JSON.stringify(items));
  }, [items]);

  const onDragStart = (index) => {
      console.log(index,"start");
    setDragIndex(index);
  
    
  };

  const onDragEnter = (index) => {
      console.log(index,"enter");
    setHoverIndex(index);
  };

  const onDragEnd = () => {
      console.log(index,"end");
    setHoverIndex(null);
  };

  const onDrop = (index) => {
      console.log(index,"drop");
    const newList = [...items];
    const draggedItem = newList[dragIndex];

    // Remove dragged item
    newList.splice(dragIndex, 1);

    // Insert at drop position
    newList.splice(index, 0, draggedItem);

    setItems(newList);
    setDragIndex(null);
    setHoverIndex(null);
  };

  return (
    <div className="flex flex-col items-center p-8 bg-gray-800 text-white h-screen">
      <h1 className="text-3xl mb-6 font-bold">Drag & Drop Reorder List</h1>

      <ul className="w-72">
        {items.map((item, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => onDragStart(index)}
            onDragEnter={() => onDragEnter(index)}
            onDragEnd={onDragEnd}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(index)}
            className={`p-3 my-2 rounded text-lg cursor-move transition-all
              ${hoverIndex === index ? "bg-blue-500" : "bg-gray-600"}
            `}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DragDropList;
