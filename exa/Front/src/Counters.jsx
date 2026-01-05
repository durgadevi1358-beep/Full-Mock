import React, { useState } from "react";
import "./Bill.css";

export default function BillingCounter() {
  const [counters, setCounters] = useState("");

  const [countersArr, setCountersArr] = useState([]);
  const [initializedCounter, setInitializedCounter] = useState(false);
  const [assignedValue, setAssignedValue] = useState(null);
  const [quantity, setQuantity] = useState("");

  function initializedCounters() {
    const count = parseInt(counters);

    if (isNaN(count) || count <= 0) {
      return;
    }
    setCountersArr(Array.from({ length: count }, () => []));
    setInitializedCounter(true);
  }
  function handleClick() {
    const qty = parseInt(quantity);

    if (isNaN(qty) || qty <= 0) {
      return;
    }

    const newCounters = countersArr.map((count) => {
     
      return count.reduce((acc, curr) => acc + curr, 0);
    });

    let countIndex = newCounters.findIndex((count) => count == 0);

    if (countIndex == -1){
      const minValue = Math.min(...newCounters);
      countIndex = newCounters.findIndex((count) => count == minValue);
    }

    const updatedCount = countersArr.map((value, idx) =>{
    return  idx == countIndex ? [...value, qty] : value
    })
    setCountersArr(updatedCount);
    setQuantity("");
    setAssignedValue(countIndex + 1);
  }

  return (
    <div className="billing-container" data-testid="billing-container">
      <h2 data-testid="heading">Billing Counter System</h2>
      {!initializedCounter ? (
        <div className="input-section" data-testid="counter-input-section">
          <input
            data-testid="counter-input"
            value={counters}
            onChange={(e) => setCounters(e.target.value)}
            type="number"
            placeholder="Number of counters"
          />
          <button
            data-testid="set-counter-button"
            onClick={initializedCounters}
          >
            Set Counters
          </button>
        </div>
      ) : (
        <>
          <div className="input-section" data-testid="customer-input-section">
            <input
              data-testid="quantity-input"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              type="number"
              placeholder="enter quantity"
            />
            <button data-testid="add-customer-button" onClick={handleClick}>
              Add Customer
            </button>
          </div>
          {assignedValue && (
            <div className="assigned-msg">
              Customer assigned to counter {assignedValue}
            </div>
          )}

          <div className="counter-wrapper" data-testid="counter-wrapper">
            {countersArr.map((value, index) => {
              return (
                <div
                  key={index}
                  className="counter"
                  data-testid={`counter - ${index}`}
                >
                  <h4>Counter {index + 1}</h4>
                  <div className="queue" data-testid={`queue- ${index}`}>
                    {value.map((qty, idx) => {
                      return (
                        <div
                          key={idx}
                          className="customer-box"
                          data-testid="customer-box"
                        >
                          {qty}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
