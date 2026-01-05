// import React, { useState } from "react";

// function Input() {
//   let [input, setInput] = useState({ name: "", desc: "" });
//   let [todos, setTodos] = useState([]);

//   function onchangeHandle(e) {
//     if (e.target == "") {
//       return null;
//     }

//     let name = e.target.name;
//     let value = e.target.value;

//     setInput((data) => ({ ...data, [name]: value }));
//   }

//   function onSubmitHandle() {
//     if (todos.length < 0) {
//       return null;
//     }
//     setTodos((todos) => [...todos, input]);

//     setInput({ name: "", desc: "" });
//   }

//   function onDelete(e) {
//     let store = todos.filter((item, index) => index !== e);

//     setTodos(store);
//   }

//   return (
//     <>
//       <div>
//         <div>
//           <input
//             name="name"
//             value={input.name}
//             type="text"
//             onChange={(e) => onchangeHandle(e)}
//           />
//           <input
//             name="desc"
//             value={input.desc}
//             type="text"
//             onChange={(e) => onchangeHandle(e)}
//           />
//           <button onClick={onSubmitHandle}>Submit</button>
//         </div>
//         <ul>
//           {todos.map((item, index) => {
//             return (
//               <li key={index}>
//                 {item.name} {item.desc}{" "}
//                 <button onClick={() => onDelete(index)}>delete</button>{" "}
//               </li>
//             );
//           })}
//         </ul>
//       </div>
//     </>
//   );
// }

// export default Input;
