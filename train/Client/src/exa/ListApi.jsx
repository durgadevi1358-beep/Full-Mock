import React, { useEffect, useState } from 'react';

const EditableTodoList = () => {
  const [todos, setTodos] = useState([]);

  // Fetch data from mock API
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const handleCheckboxChange = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleTitleChange = (id, newTitle) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  const handleSave = () => {
    todos.forEach(todo => {
      fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo)
      })
        .then(res => res.json())
        .then(data => console.log('Updated:', data));
    });
  };

  return (
    <div>
      <h2>Editable Todo List</h2>
      {todos.map(todo => (
        <div
          key={todo.id}
          style={{
            marginBottom: '10px',
            backgroundColor: todo.completed ? '#e0ffe0' : '#ffe0e0',
            padding: '10px', borderRadius: '5px'
          }}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleCheckboxChange(todo.id)}
          />
          <input
            type="text"
            value={todo.title}
            onChange={(e) => handleTitleChange(todo.id, e.target.value)}
            style={{ marginLeft: '10px', width: '60%' }}
          />
        </div>
      ))}
      <button onClick={handleSave}>Save All</button>
    </div>
  );
};

export default EditableTodoList;
