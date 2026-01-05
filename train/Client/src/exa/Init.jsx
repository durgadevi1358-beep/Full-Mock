import React, { useState } from 'react';

const AgreementForm = () => {

  
  const [checked, setChecked] = useState({
    terms: false,
    age: false,
    privacy: false,
  });

  const allChecked = Object.values(checked).every(Boolean);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checked.terms}
          onChange={() => setChecked(prev => ({ ...prev, terms: !prev.terms }))}
        />
        Accept Terms
      </label>
      <label>
        <input
          type="checkbox"
          checked={checked.age}
          onChange={() => setChecked(prev => ({ ...prev, age: !prev.age }))}
        />
        Confirm Age 18+
      </label>
      <label>
        <input
          type="checkbox"
          checked={checked.privacy}
          onChange={() => setChecked(prev => ({ ...prev, privacy: !prev.privacy }))}
        />
        Accept Privacy Policy
      </label>
      <button disabled={!allChecked}>Submit</button>
    </div>
  );
};

export default AgreementForm;



