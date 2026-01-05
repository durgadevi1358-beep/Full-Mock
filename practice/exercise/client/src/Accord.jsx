import React, { useState } from "react";
import { FaChevronUp } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";

const items = [
  {
    title: "JavaScript Basics",
    content: "Learn variables, functions, and loops in JavaScript.",
  },
  {
    title: "React.js Overview",
    content: "Understand components, state, and props in React.",
  },
  {
    title: "Node.js",
    content: "Basics of server-side development with Node.js.",
  },
  {
    title: "Full-Stack Development",
    content: "Build full-stack apps with React and Node.js.",
  },
];

function Accord() {
  const [showIndex, setShowIndex] = useState(null);

  function handleCheck(i) {
    setShowIndex(showIndex === i ? null : i);
  }

  return (
    <div>
      <ul>
        {items &&
          items.map((item, i) => {
            return (
              <div onClick={() => handleCheck(i)}>
                <div>
                  <span>{item.title}</span>
                  {i == showIndex ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                {i == showIndex && <p>{item.content}</p>}
              </div>
            );
          })}
      </ul>
    </div>
  );
}

export default Accord;




