import React, { useState } from 'react';

const UserCheckboxList = () => {
  const users = [
    { id: 1, name: 'Durga' },
    { id: 2, name: 'Ankit' },
    { id: 3, name: 'Priya' }
  ];

  const [selectedIds, setSelectedIds] = useState([]);

  const handleToggle = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div>
      {users.map(user => (
        <label key={user.id}>
          <input
            type="checkbox"
            checked={selectedIds.includes(user.id)}
            onChange={() => handleToggle(user.id)}
          />
          {user.name}
        </label>
      ))}
      <div>
        <strong>Selected IDs:</strong> {selectedIds.join(', ')}
      </div>
    </div>
  );
};

export default UserCheckboxList;
