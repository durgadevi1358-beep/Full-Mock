import React, { useEffect, useState } from "react";

import axios from "axios";
import { Link } from "react-router-dom";
import {toast} from "react-toastify"

function TodoLists() {
  const [data, setData] = useState();

  useEffect(() => {
    const userData = async () => {
      try {
           let userTodo = await axios.get("http://localhost:3030/userTodo");
           toast.success("Successfully Fetched User Data")
      return setData(userTodo.data);
        
      } catch (error) {
        console.log(error.message)

        toast.error(error.message)
      }
   
    };

    setTimeout(() => {
      (async () => await userData())();
    }, 2000);
  }, []);

  const handleDelete = (id) => {
    const userData = async () => {
      let userTodo = await axios.delete("http://localhost:3030/userTodo/" + id);
      console.log(userTodo);
      location.reload()
      
    };
    userData();
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center w-full h-full p-2">
        <div className="p-2 m-2 flex justify-between">
          <h2 className="">List of Users</h2>
        </div>
        <div className="bg-white shadow-2xl w-full p-4 rounded">
          <div className="flex justify-end">
            <Link className="btn btn-sm btn-info" to={"/create"}>
              ADD
            </Link>
          </div>
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Name</th>
                <th scope="col">Like</th>
                <th scope="col">Activity</th>
              </tr>
            </thead>
            <tbody>
              {data &&
                data.map((d, i) => {
                  return (
                    <tr key={d.id}>
                      {" "}
                      <td>{d.id}</td>
                      <td>{d.name}</td>
                      <td>{d.like}</td>
                      <td>
                        <Link to={`/read/${d.id}`}>
                          <button className="btn btn-sm btn-primary me-2">
                            READ
                          </button>
                        </Link>
                        <Link to={`/update/${d.id}`}>
                          <button className="btn btn-sm btn-secondary me-2">
                            UPDATE
                          </button>
                        </Link>
                        <button
                          onClick={(e) => handleDelete(d.id)}
                          className="btn btn-sm btn-danger"
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default TodoLists;
