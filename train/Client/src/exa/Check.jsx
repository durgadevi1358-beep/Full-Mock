import React, { useState } from 'react';

const SelectAllFruits = () => {
  const fruits = ['Apple', 'Banana', 'Orange'];
  const [checked, setChecked] = useState({});

  const allSelected = fruits.every(fruit => checked[fruit]);
console.log(allSelected);

  const toggleFruit = (fruit) => {
    setChecked(prev => ({
      ...prev,
      [fruit]: !prev[fruit]
    }));
  };

  const toggleAll = () => {
    const newChecked = {}
    fruits.forEach(fruit => {
      newChecked[fruit] = !allSelected;
    });
    setChecked(newChecked);
  };

  return (
    <div>
      <label>
        <input type="checkbox" checked={allSelected} onChange={toggleAll} />
        Select All
      </label>
      {fruits.map(fruit => (
        <label key={fruit}>
          <input
            type="checkbox"
            checked={checked[fruit]}
            onChange={() => toggleFruit(fruit)}
          />
          {fruit}
        </label>
      ))}
    </div>
  );
};

export default SelectAllFruits;
