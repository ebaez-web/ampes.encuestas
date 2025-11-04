import React from "react";

const OPTIONS = [
  { id: "learning", label: "Mesa de diálogo", icon: "📚" },
  { id: "networking", label: "Networking", icon: "🤝" },
  { id: "entertainment", label: "Conferencias", icon: "🎉" },
  { id: "work", label: "Trabajo", icon: "💼" },
  { id: "curiosity", label: "Curiosidad", icon: "🔎" },
];

const Question5 = ({ value, onChange }) => {
  return (
    <div className="question">
      <h2 className="question-title">¿Cuál es el motivo de tu visita?</h2>

      <div className="options-grid">
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            className={`option-button ${value === option.id ? "selected" : ""}`}
            onClick={() => onChange(option.id)}
          >
            <span className="option-icon">{option.icon}</span>
            <span className="option-label">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question5;
