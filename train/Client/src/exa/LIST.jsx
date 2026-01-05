
import React, { useState } from 'react';

const TermsCheckbox = () => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={() => setAgreed(prev => !prev)}
        />
        I agree to the terms
      </label>
      {agreed && <p>You agreed to the terms.</p>}
    </div>
  );
};

export default TermsCheckbox;
