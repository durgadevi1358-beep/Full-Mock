import React, { useEffect, useState } from "react";

function Api() {
  const api_url = "https://jsonplaceholder.typicode.com/users";

  const [data, setData] = useState([]);

  useEffect(() => {
    let call = async () => {
      try {
        let res = await fetch(api_url);
        let info = await res.json();
        setData(info);
      } catch (error) {
        console.log(error);
      }
    };
    call();
  }, []);

  function onchangeHandle(e) {
  
    let store=e.target.value.toLowerCase()
    const item=data.filter((item)=>item.name.toLowerCase().includes(store))
    setData(item)

  }



  return (
    <div>
      <div>
        <input type="text" onChange={onchangeHandle} />
        
      </div>

      <ol>
        { data.map((item, index) => {
          return <li key={index}>{item.name}</li>;
        })} 
      </ol>

    </div>
  );
}

export default Api;
