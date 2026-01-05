import React, { useEffect, useState } from "react";

import axios from "axios";

function UserList() {
  const [users, setUsers] = useState("");

  useEffect(() => {
    const data = async () => {
      try {
        const userData = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(userData.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    data();
  }, []);

  function checkedData(e) {
    const data = users.filter((u) => {
      return u.name.toLowerCase().includes(e.target.value.toLowerCase());
    });
   
    setUsers(data);
  }

  return (
    <>
      <div>
        <input
          type="text"
          className="p-2 w-64 m-2 border-2"
          onChange={checkedData}
        />
        <ul>
          {users &&
            users.map((u, i) => {
              return (
                <li key={i} id={u.id}>
                  {u.name}
                </li>
              );
            })}
        </ul>
      </div>
    </>
  );
}

export default UserList;
