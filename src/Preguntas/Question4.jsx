import React from "react";

const OPTIONS = [
  { id: "yes", label: "Sí", icon: "✅", color: "green" },
  { id: "no", label: "No", icon: "❌", color: "red" },
  { id: "maybe", label: "Tal vez", icon: "🤔", color: "orange" },
];

const Question4 = ({ value, onChange }) => {
  return (
    <div className="question">
      <h2 className="question-title">
        ¿Asistirías de nuevo a este evento el próximo año?
      </h2>

      <div className="yes-no-maybe-container">
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            className={`yes-no-button ${
              value === option.id ? "selected" : ""
            } ${option.color}`}
            onClick={() => onChange(option.id)}
          >
            <span className="option-icon-large">{option.icon}</span>
            <span className="option-label-large">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question4;
