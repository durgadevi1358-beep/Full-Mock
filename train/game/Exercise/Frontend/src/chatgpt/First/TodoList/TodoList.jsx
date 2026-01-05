import React, { useState } from "react";
import ListItems from "./ListItems";

function TodoList() {
  const [todo, setTodo] = useState([
    { Id: 1, Name: "Durga", Hobbies: "Learning", Checked: false },
    { Id: 2, Name: "Babu", Hobbies: "Swimming", Checked: false },
  ]);

  const [newTodo, setNewTodo] = useState({ Name: "", Hobbies: "" });
  const [edit, setEdit] = useState(false);
  const [currId, setCurrID] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (newTodo.Name.length > 0 && newTodo.Hobbies.length > 0) {
      if (edit) {
        const editTodo = todo.map((tod) =>
          tod.Id === currId
            ? { ...tod, Name: newTodo.Name, Hobbies: newTodo.Hobbies }
            : tod
        );
        setTodo(editTodo);
        setCurrID(null);
        setEdit(false);
        setNewTodo({ Name: "", Hobbies: "" });
      } else {
        let Id = todo.length? todo[todo.length - 1].Id + 1 :1;

        const newTodos = {
          Id,
          Name: newTodo.Name,
          Hobbies: newTodo.Hobbies,
          Checked: false,
        };
        setTodo((prev) => [...prev, newTodos]);
        setNewTodo({ Name: "", Hobbies: "" });
      }
      
    }
  }
 

  function handleCheck(id) {
    const checkedTodo = todo.map((tod) =>
      tod.Id === id ? { ...tod, Checked: !tod.Checked } : tod
    );

    return setTodo(checkedTodo);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setNewTodo((prev) => ({ ...prev, [name]: value }));
  }

  function handleEdit(id) {
    const editTodo = todo.find((tod) => tod.Id === id);
    setEdit(true);
    setCurrID(id);
    setNewTodo(editTodo);
  }

  function handleDelete(id) {
    const editTodo = todo.filter((tod) => tod.Id !== id);

    setTodo(editTodo);
  }

  return (
    <>
      <div>
        <form onSubmit={handleSubmit} className="p-4">
          <input
            className="p-3 m-3 text-lg border-black border-2 rounded"
            type="text"
            placeholder="enter the name"
            name="Name"
            value={newTodo.Name}
            onChange={handleChange}
          />
          <input
            className="p-3 m-3 text-lg border-black border-2 rounded"
            type="text"
            placeholder="enter the hobbies"
            name="Hobbies"
            value={newTodo.Hobbies}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="bg-green-600 p-4 rounded hover:bg-green-800"
          >
            {edit ? "SAVE" : "ADD"}
          </button>
        </form>
        <ListItems
          todo={todo}
          handleCheck={handleCheck}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </div>
    </>
  );
}

export default TodoList;
