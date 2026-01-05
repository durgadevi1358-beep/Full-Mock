import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function CreateTodo() {
  const [values, setValues] = useState({
    name: "",
    like: "",
  });

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const data = async () => {
      try {
        const res = await axios.post("http://localhost:3030/userTodo", values);
        console.log(res);
        navigate("/TodoLists");
      } catch (error) {
        console.log(error.message);
      }
    };

    data();
  }

  return (
    <>
      <div className="flex flex-col justify-center items-center p-3">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-2xl rounded p-4 m-4"
        >
          <div className="">
            <h2>Create User</h2>
          </div>
          <input
            type="text"
            className="p-2 m-2 border-2 rounded border-black"
            placeholder="enter the name"
            name="name"
            onChange={(e) => setValues({ ...values, name: e.target.value })}
          />
          <input
            type="text"
            className="p-2 m-2 border-2 rounded border-black"
            placeholder="enter the like"
            name="like"
            onChange={(e) => setValues({ ...values, like: e.target.value })}
          />
          <button type="submit" className="btn btn-sm btn-info">
            ADD
          </button>
        </form>
      </div>
    </>
  );
}

export default CreateTodo;




