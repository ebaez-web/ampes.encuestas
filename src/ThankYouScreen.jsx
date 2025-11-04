import React, { useEffect } from "react";

const ThankYouScreen = ({ onRestart }) => {
  useEffect(() => {
    // Reiniciar después de 3 segundos
    const timer = setTimeout(() => {
      if (onRestart) {
        onRestart();
      }
    }, 3000);

    // Limpiar el timer si el componente se desmonta
    return () => clearTimeout(timer);
  }, [onRestart]);

  return (
    <div className="thank-you-screen">
      <div className="thank-you-content">
        <div className="success-icon">✅</div>
        <h1 className="thank-you-title">¡Gracias por tu participación!</h1>
        <p className="thank-you-message">
          Tu opinión es muy valiosa para nosotros y nos ayuda a mejorar nuestros
          eventos.
        </p>
        <div className="thank-you-emoji">🎉</div>
      </div>
    </div>
  );
};

export default ThankYouScreen;
