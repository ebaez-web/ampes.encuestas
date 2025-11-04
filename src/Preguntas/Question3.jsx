import React from "react";

const Question3 = ({ value, onChange }) => {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="question">
      <h2 className="question-title">
        ¿Qué tan probable es que recomiendes este evento a alguien más?
      </h2>

      <div className="rating-labels">
        <span className="rating-label-left">Poco probable</span>
        <span className="rating-label-right">Muy probable</span>
      </div>

      <div className="rating-scale">
        {numbers.map((num) => (
          <button
            key={num}
            className={`rating-button ${value === num ? "selected" : ""}`}
            onClick={() => onChange(num)}
            aria-label={`Calificación ${num}`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question3;
