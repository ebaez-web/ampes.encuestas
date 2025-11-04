import React from "react";

const OPTIONS = [
  { id: "social", label: "Redes sociales", icon: "📱" },
  { id: "friends", label: "Sitio Web", icon: "🌐" },
  { id: "email", label: "Amigos/Conocidos", icon: "👥" },
  { id: "advertising", label: "Publicidad", icon: "📢" },
  { id: "other", label: "Otro", icon: "🔍" },
];

const Question2 = ({ value, onChange }) => {
  return (
    <div className="question">
      <h2 className="question-title">¿Cómo te enteraste del evento?</h2>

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

export default Question2;
