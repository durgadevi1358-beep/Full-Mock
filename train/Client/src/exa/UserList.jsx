import React, { useState } from 'react';

const UserList = () => {
  const users = [
    { id: 1, name: 'Durga' },
    { id: 2, name: 'Priya' },
    { id: 3, name: 'Vikas' }
  ];

  const [selected, setSelected] = useState({});

  const toggleUser = (id) => {
    setSelected(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <ul>
      {users.map(user => (
        <li
          key={user.id}
          style={{
            backgroundColor: selected[user.id] ? '#e6f7ff' : 'transparent',
            padding: '8px',
            marginBottom: '4px'
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={selected[user.id]}
              onChange={() => toggleUser(user.id)}
            />
            {user.name}
          </label>
        </li>
      ))}
    </ul>
  );
};

export default UserList;
