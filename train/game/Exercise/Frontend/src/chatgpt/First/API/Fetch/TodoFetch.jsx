import React, { useEffect } from "react";
import { useState } from "react";
import ListFetch from "./ListFetch";
import { toast } from "react-toastify";
import api from "./api";
function TodoFetch() {
  const API_URL = "http://localhost:3500/todo";

  const [todo, setTodo] = useState([]);
  const [newTodo, setNewTodo] = useState({ Name: "", Hobbies: "" });
  const [edit, setEdit] = useState(false);
  const [currId, setCurrID] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const todoList = async () => {
      try {
        const todos = await fetch(API_URL);
        if (!todos.ok) {
          throw Error("Did not receive expected data");
        }
        const data = await todos.json();
        console.log(data);
        setTodo(data);
        toast.success("Todos List Fetched");
      } catch (error) {
        toast.error(error);
      } finally {
        setLoading(false);
      }
    };

    setTimeout(() => {
      todoList();
    }, 2000);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (newTodo.Name.length > 0 && newTodo.Hobbies.length > 0) {
      if (edit) {
        const editTodo = todo.map((tod) =>
          tod.id === currId
            ? { ...tod, Name: newTodo.Name, Hobbies: newTodo.Hobbies }
            : tod
        );
        setTodo(editTodo);
        const editTodoList = {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newTodo),
        };

        const reqURL = `${API_URL}/${currId}`;
        const result = await api(reqURL, editTodoList);

        if (result) {
          toast.error(result);
        }

        setCurrID(null);
        setEdit(false);
        setNewTodo({ Name: "", Hobbies: "" });
      } else {
        let id = todo.length ? parseInt(todo[todo.length - 1].id) + 1 : 1;
        id = id.toString();
        const newTodos = {
          id,
          Name: newTodo.Name,
          Hobbies: newTodo.Hobbies,
          checked: false,
        };
        setTodo((prev) => [...prev, newTodos]);
        const reqMthod = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newTodos),
        };

        const result = await api(API_URL, reqMthod);

        if (result) {
          toast.error(result);
        }

        setNewTodo({ Name: "", Hobbies: "" });
      }
    }
  }

  async function handleCheck(id) {
    const checkedTodo = todo.map((tod) =>
      tod.id === id ? { ...tod, checked: !tod.checked } : tod
    );

    const checkedData = checkedTodo.filter((tod) => tod.id === id);
    console.log(checkedData[0].checked);

    setTodo(checkedTodo);
    const reqMthod = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ checked: checkedData[0].checked }),
    };
    const reqURL = `${API_URL}/${id}`;
    const result = await api(reqURL, reqMthod);

    if (result) {
      toast.error(result);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setNewTodo((prev) => ({ ...prev, [name]: value }));
  }

  function handleEdit(id) {
    const editTodo = todo.find((tod) => tod.id === id);
    setEdit(true);
    setCurrID(id);
    setNewTodo(editTodo);
  }

  async function handleDelete(id) {
    const editTodo = todo.filter((tod) => tod.id !== id);
    setTodo(editTodo);

    const deleteTodo = {
      method: "DELETE",
    };
    const reqURL = `${API_URL}/${id}`;

    const result = await api(reqURL, deleteTodo);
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
        {<p>{loading && "Loading..."}</p>}
        {!loading && (
          <ListFetch
            todo={todo}
            handleCheck={handleCheck}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        )}
      </div>
    </>
  );
}

export default TodoFetch;
