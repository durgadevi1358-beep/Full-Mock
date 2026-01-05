import axios from "axios";
import React from "react";
import { useEffect, useRef, useState } from "react";
import uuid from "react-uuid";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";

export let TodoContext = createContext();

function ContextTodo(props) {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  // function TaskReducer(state, action) {
  //   switch (action.type) {
  //     case "ADD_TASK":
  //       const id = parseInt(Math.random() * 1000);
  //       let task = { id, ...action.payload };
  //       return task
  //       // return { ...state, TaskList: [...state.TaskList, task] };

  //     case "Remove_TASK":
  //       let list = state.TaskList.filter(
  //         (task, i) => task.id !== action.payload.id
  //       );
  //       return { ...state, TaskList: list };
  //     case "Toggle_Task":
  //       let toggleTask = state.TaskList.map((task, i) =>
  //         task.id == action.payload.id ? !action.payload : task
  //       );
  //       return { ...state, TaskList: [toggleTask] };
  //     case "Update_TASK":
  //       let updateList = state.TaskList.map((task, i) =>
  //         task.id == action.payload.id ? action.payload : task
  //       );
  //       return { ...state, TaskList: [updateList] };
  //       case "SET_TASK":

  //         return {...state,TaskList:action.payload}
  //     default:
  //       return state;
  //   }
  // }

  const navigate = useNavigate();
  const [user, setUser] = useState();
  const [values, setValues] = useState();
  
  useEffect(() => {
    const getData = async () => {
      const fetchData = await axios.get("http://localhost:3100/Users");
          setUser(fetchData.data)
    };
    getData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    let name = nameRef.current.value;
    let email = emailRef.current.value;
    let id = uuid();
    const fetchData = await axios.post("http://localhost:3100/Users", {
      id,
      name,
      email,
    });
    console.log(fetchData.data);
    nameRef.current.value = "";
    emailRef.current.value = "";

    navigate("/listItems");
    location.reload();
  };

  const handleUpdate = async (id) => {
    console.log(id);

    let name = nameRef.current.value;
    let email = emailRef.current.value;

    const fetchData = await axios.put("http://localhost:3100/Users/" + id, {
      id,
      name,
      email,
    });

    console.log(fetchData.data);
    nameRef.current.value = "";
    emailRef.current.value = "";
  };

  const handleRead = async (id) => {
    console.log(id);

    const fetchData = await axios.get("http://localhost:3100/Users/" + id);

    console.log(fetchData.data);
    setValues(fetchData.data);
  };

  const handleDelete = async (id) => {
    console.log(id);

    const fetchData = await axios.delete("http://localhost:3100/Users/" + id);

    console.log(fetchData.data);
    setValues(fetchData.data);
    location.reload();
  };

  // const [state, dispatch] = useReducer(TaskReducer, {
  //   TaskList: [],
  //   TaskType: {},
  // });

  const value = {
    nameRef,
    emailRef,
    user,
    setUser,
    handleCreate,
    handleUpdate,
    values,
    handleRead,
    handleDelete,
  };

  return (
    <>
      <TodoContext.Provider value={value}>
        {props.children}
      </TodoContext.Provider>
    </>
  );
}

export default ContextTodo;
