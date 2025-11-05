import React, { useState } from "react";
import Question1 from "./Preguntas/Question1";
import Question2 from "./Preguntas/Question2";
import Question3 from "./Preguntas/Question3";
import Question4 from "./Preguntas/Question4";
import Question5 from "./Preguntas/Question5";
import CommentsQuestion from "./coments";
import ThankYouScreen from "./ThankYouScreen";
import { saveSurvey } from "../src/surveyService";

const TOTAL_QUESTIONS = 6;

const Survey = ({ eventId }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({
    likeEvent: null,
    howDidYouKnow: null,
    recommendation: null,
    wouldAttendAgain: null,
    visitReason: null,
    comments: "",
  });

  // Función para reiniciar la encuesta
  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({
      likeEvent: null,
      howDidYouKnow: null,
      recommendation: null,
      wouldAttendAgain: null,
      visitReason: null,
      comments: "",
    });
  };

  // Al responder, guarda y avanza automáticamente
  const handleAnswer = (questionKey, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionKey]: value,
    }));

    // Avanza automáticamente solo en las primeras 5 preguntas (0-4)
    setTimeout(() => {
      if (currentQuestion < 5) {
        setCurrentQuestion((prev) => prev + 1);
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      console.log("📤 Enviando encuesta...");

      const surveyId = await saveSurvey(eventId || "default-event", answers);

      console.log("✅ Encuesta guardada exitosamente con ID:", surveyId);

      // Ir a pantalla de agradecimiento
      setCurrentQuestion(TOTAL_QUESTIONS);
    } catch (error) {
      console.error("❌ Error al enviar encuesta:", error);
      alert("Hubo un error al enviar la encuesta. Por favor intenta de nuevo.");
    }
  };

  const renderQuestion = () => {
    switch (currentQuestion) {
      case 0:
        return (
          <Question1
            value={answers.likeEvent}
            onChange={(value) => handleAnswer("likeEvent", value)}
          />
        );
      case 1:
        return (
          <Question2
            value={answers.howDidYouKnow}
            onChange={(value) => handleAnswer("howDidYouKnow", value)}
          />
        );
      case 2:
        return (
          <Question3
            value={answers.recommendation}
            onChange={(value) => handleAnswer("recommendation", value)}
          />
        );
      case 3:
        return (
          <Question4
            value={answers.wouldAttendAgain}
            onChange={(value) => handleAnswer("wouldAttendAgain", value)}
          />
        );
      case 4:
        return (
          <Question5
            value={answers.visitReason}
            onChange={(value) => handleAnswer("visitReason", value)}
          />
        );
      case 5:
        return (
          <CommentsQuestion
            value={answers.comments}
            onChange={(value) =>
              setAnswers((prev) => ({ ...prev, comments: value }))
            }
          />
        );
      case TOTAL_QUESTIONS:
        return <ThankYouScreen onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  if (currentQuestion === TOTAL_QUESTIONS) {
    return <ThankYouScreen onRestart={handleRestart} />;
  }

  return (
    <div className="survey-container">
      <div className="survey-header">
        <img
          src="../../img/ampes_Logo.png"
          alt="Logo"
          className="survey-logo"
        />
      </div>

      <div className="survey-progress">
        <div className="progress-dots">
          {Array.from({ length: TOTAL_QUESTIONS }).map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${
                index < currentQuestion ? "completed" : ""
              } ${index === currentQuestion ? "active" : ""}`}
            />
          ))}
        </div>
        <span className="progress-text">
          {currentQuestion + 1} de {TOTAL_QUESTIONS}
        </span>
      </div>

      <div className="survey-content">
        <div className="question-container">{renderQuestion()}</div>
      </div>

      <div className="navigation-buttons">
        {currentQuestion > 0 && currentQuestion < TOTAL_QUESTIONS && (
          <button onClick={handlePrevious} className="btn btn-secondary">
            ← Anterior
          </button>
        )}

        <div style={{ flex: currentQuestion === 0 ? 0 : 1 }}></div>

        {/* Botón Enviar en la página de comentarios (índice 5) */}
        {currentQuestion === 5 && (
          <button onClick={handleSubmit} className="btn btn-primary">
            Enviar
          </button>
        )}
      </div>
    </div>
  );
};

export default Survey;
