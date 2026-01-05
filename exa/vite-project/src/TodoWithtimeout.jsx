import React, { useEffect, useState } from 'react';
import "./todos.css";

function TodoWithTimeout() {
  // Add your state variables here
  const [todo, setTodo] = useState([]);

  const [items,setItems] =useState("")

  function handleClick() {
    if (!items.trim()) {
      return null;
    }
    const id = Date.now();
    setTodo((prev) => [...prev, { id: id, name: items ,time:0, isRunning:false} ])
    setItems("")
  }


  const toggleTimer = (id) => {
    setTodo((prev)=> prev.map((todo)=>todo.id === id ? {...todo, isRunning:!todo.isRunning}:todo))
  }

  const resetTimer = (id) => {
    setTodo((prev) => prev.map((todo) => todo.id === id ? { ...todo, time:0 ,isRunning: false } : todo))
  }

  // Add your useEffect for cleanup here

  // Add your helper functions here (formatTime, handleAddTodo, etc.)

  function handleDelete(id) {

    setTodo((prev)=>prev.filter((todo)=>todo.id !==id))
  }


  useEffect(() => {

    if (!todo.some(t => t.isRunning)) return;
   let interval = setInterval(() => {
      setTodo((prev) =>
      
          prev.map((t) => (t.isRunning ? { ...t, time: t.time + 1 } : t))
          
  
      );
    }, 500);
    return () => clearInterval(interval);

  }, []);


  console.log(todo);
  

  const formatTime = (seconds) => {

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };


  return (
    <div className="todo-container">
      <h2>Todo with Timer</h2>
      <div className="input-container">
        <input
          value={items}
        onChange={(e)=>setItems(e.target.value)}
          type="text"
          className="todo-input"
          data-testid="todo-input"
          placeholder="Enter todo"
          // Add your value and onChange handlers
        />
        <button
          className="add-button"
          data-testid="add-button"
          // Add your onClick handler
          onClick={handleClick}
        >
          Add
        </button>
      </div>
      <ul className="todo-list">
        {/* Map through your todos here */}
        {todo && todo.map((tod, i) => {
          return <li key={i} data-testid="todo-item" className="todo-item">
            <span className="todo-text">{tod.name}</span>
            <div className="timer">{formatTime(tod.time)}</div>
            <div className="button-group">
              <button onClick={()=>toggleTimer(tod.id)} className="timer-button start"> {tod.isRunning ? "Pause" : "Start"}</button>
              <button className="timer-button reset" onClick={()=>resetTimer(tod.id)}>Reset</button>
              <button
               onClick={()=>handleDelete(tod.id)}
                className="delete-button">Delete</button>
            </div>
          </li>
        })}
      </ul>
    </div>
  );
}

export default TodoWithTimeout;



