import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
function UpdateTodo() {
  const [values, setValues] = useState({
      name: "",
      like: "",
    });

 const navigate=useNavigate()
  const {id}=useParams();

  useEffect(()=>{
      const data = async () => {
      try {
        const res = await axios.get("http://localhost:3030/userTodo/"+id);
        console.log(res);
        setValues(res.data)
      } catch (error) {
        console.log(error.message);
      }
    };

    data();
  },[])

  function handleUpdate(e) {
    e.preventDefault();
 const data = async () => {
      try {
        const res = await axios.put("http://localhost:3030/userTodo/"+id,values);
        console.log(res);
       navigate("/TodoLists")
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
          onSubmit={handleUpdate}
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
            value={values.name}
             onChange={(e) => setValues({ ...values, name: e.target.value })}
          />
          <input
            type="like"
            className="p-2 m-2 border-2 rounded border-black"
            placeholder="enter the like"
            name="like"
            value={values.like}
            onChange={(e) => setValues({ ...values, like: e.target.value })}
            
          />
          <button className="btn btn-sm btn-success me-2">
            Update
          </button>
          <Link to={"/TodoLists"}><button  className="btn btn-sm btn-secondary" >Back</button></Link>
        </form>
      </div>
    </>
  );
}

export default UpdateTodo;
