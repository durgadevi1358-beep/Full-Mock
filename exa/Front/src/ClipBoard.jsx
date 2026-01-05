import { useState } from "react";
import "./clip.css"
function CopyClipboard() {

  const [text, setText] = useState("");
const [error, setError] = useState("");
const [copied, setCopied] = useState(false);

  function handleCopy(value) {

    if (!value.trim()) {
      setCopied("")
    return  setError("Type some values to copy")
    }
    setError("");
   navigator.clipboard.writeText(value)
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   

  }

  return (
    <div className="copyToClipboard">
      <h1>Copy to Clipboard</h1>
      <p>Click the button to copy the text</p>

      <div className="copyToClipboard-container">
        <div className="form">
          <label htmlFor="text">
            Enter your text:
            <input
              type="text"
              id="text"
              onChange={(e)=>setText(e.target.value)}
              data-testid="input-field"
              placeholder="Type Something"
            />
          </label>
          <button
            onClick={() => {
              handleCopy(text);
            }}
            className="btn"
            data-testid="copy-button"
          >
            Copy
          </button>

           {copied && (
          <p data-testid="copied-message" className="message">
            ✔ Copied!
          </p>
        )}
        {error && (<p className="errorMessage"  data-testid="error-message">{error}</p>)}
        </div>
       
      </div>
    </div>
  );
}

export default CopyClipboard;
