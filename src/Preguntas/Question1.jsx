import React from "react";

const Question1 = ({ value, onChange }) => {
  return (
    <div className="question">
      <h2 className="question-title">¿Te está gustando el evento?</h2>

      <div className="thumbs-container">
        <button
          className={`thumb-button ${value === true ? "selected" : ""}`}
          onClick={() => onChange(true)}
          aria-label="Me gusta"
        >
          <span className="thumb-icon">👍</span>
          <span className="thumb-label">Sí</span>
        </button>

        <button
          className={`thumb-button ${value === false ? "selected" : ""}`}
          onClick={() => onChange(false)}
          aria-label="No me gusta"
        >
          <span className="thumb-icon">👎</span>
          <span className="thumb-label">No</span>
        </button>
      </div>
    </div>
  );
};

export default Question1;
