

import React, { useState, useEffect } from 'react';

const New = ({ items }) => {
  const [selectedItems, setSelectedItems] = useState({});
  const [selectAll, setSelectAll] = useState(false);

  // Initialize selectedItems with false for all item IDs
  useEffect(() => {
    const initialSelection = {};
    items.forEach(item => {
      initialSelection[item.id] = false;      
    });
     
    setSelectedItems(initialSelection);
  }, [items]);

  // Handle individual checkbox change
  const handleCheckboxChange = (id) => {
    setSelectedItems(prev => {
      const updated = { ...prev, [id]: !prev[id] };     
      const allChecked = Object.values(updated).every(val => val);
      setSelectAll(allChecked);
      return updated;
    });
  };

  // Handle "Select All" checkbox
  const handleSelectAllChange = () => {
    const newSelectAll = !selectAll;
    const updatedSelections = {};
    items.forEach(item => {
      updatedSelections[item.id] = newSelectAll;
    });
    setSelectedItems(updatedSelections);
    setSelectAll(newSelectAll);
  };

const styles = {
  container: {
    width: '300px',
    margin: '20px auto',
    fontFamily: 'Arial, sans-serif',
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  selectAll: {
    display: 'block',
    marginBottom: '12px',
    fontSize: '16px',
  },
  list: {
    listStyleType: 'none',
    padding: 0
  },
  item: {
    padding: '8px',
    marginBottom: '6px',
    borderRadius: '4px',
    transition: 'background-color 0.3s ease'
  }
};


  return (
    <div style={styles.container}>
      <label style={styles.selectAll}>
        <input
          type="checkbox"
          checked={selectAll}
          onChange={handleSelectAllChange}
        />
        Select All
      </label>

      <ul style={styles.list}>
        {items.map(item => (
          <li
            key={item.id}
            style={{
              ...styles.item,
              backgroundColor: selectedItems[item.id] ? '#d0f0c0' : '#fff',
              fontWeight: selectedItems[item.id] ? 'bold' : 'normal'
            }}
          >
            <label>
              <input
                type="checkbox"
                checked={selectedItems[item.id] || false}
                onChange={() => handleCheckboxChange(item.id)}
              />
              {item.name}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};



export default New



