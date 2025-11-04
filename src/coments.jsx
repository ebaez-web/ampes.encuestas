import React from "react";

const CommentsQuestion = ({ value, onChange }) => {
  return (
    <div className="question">
      <h2 className="question-title">Comentarios adicionales</h2>
      <p className="question-subtitle">(Opcional)</p>

      <textarea
        className="comments-textarea"
        placeholder="Si deseas, comparte tus comentarios sobre el evento..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        maxLength={500}
      />

      <div className="character-count">{value.length}/500 caracteres</div>
    </div>
  );
};

export default CommentsQuestion;
