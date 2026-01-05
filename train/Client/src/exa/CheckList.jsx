import React, { useState } from 'react';

const SkillSelector = () => {
  const skills = ['HTML', 'CSS', 'JavaScript'];
  const [selected, setSelected] = useState({});

  const handleChange = (skill) => {
    setSelected(prev => ({
      ...prev,
      [skill]: !prev[skill]
    }));
  };

  return (
    <div>
      <h3>Select Skills</h3>
      {skills.map(skill => (
        <label key={skill}>
          <input
            type="checkbox"
            checked={selected[skill]}
            onChange={() => handleChange(skill)}
          />
          {skill}
        </label>
      ))}
      <p>Selected: {Object.keys(selected).filter((k) =>  selected[k]).join(', ') || 'None'  }</p>
    </div>
  );
};

export default SkillSelector;



