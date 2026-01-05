import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Accordion({ items }) {
  const [show, setShow] = useState(false);
  const [checked, setChecked] = useState(false);

  return (
    <div>
      {items ? (
        items.map((item, i) => {
          return (
            <div>
              <p>
                {item.title}
                {!show ? (
                  <FaChevronUp onClick={() => setShow(!show)} />
                ) : (
                  <FaChevronDown onClick={() => setShow(!show)} />
                )}
              </p>

              <p></p>
            </div>
          );
        })
      ) : (
        <div>No items available</div>
      )}
    </div>
  );
}

export default Accordion;
