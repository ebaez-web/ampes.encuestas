import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

const QRScannerScreen = ({ onDetected, onSkip }) => {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let scanner = null;

    const initScanner = async () => {
      try {
        scanner = new Html5QrcodeScanner(
          "qr-reader",
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
            rememberLastUsedCamera: true,
            showTorchButtonIfSupported: true,
          },
          false
        );

        const onScanSuccess = (decodedText, decodedResult) => {
          console.log(
            `✅ QR escaneado exitosamente: ${decodedText}`,
            decodedResult
          );

          // Detener el escáner
          if (scanner) {
            scanner.clear().catch((err) => {
              console.error("Error al limpiar escáner:", err);
            });
          }

          setScanning(false);
          onDetected(decodedText);
        };

        const onScanFailure = (error) => {
          // Este error se dispara constantemente mientras busca QR, es normal
        };

        // Iniciar el escáner
        scanner.render(onScanSuccess, onScanFailure);
        setScanning(true);
        console.log("📷 Cámara iniciada correctamente");
      } catch (err) {
        console.error("❌ Error al iniciar cámara:", err);
        setError("No se pudo acceder a la cámara. Verifica los permisos.");
      }
    };

    initScanner();

    // Cleanup
    return () => {
      if (scanner) {
        scanner.clear().catch((error) => {
          console.error("Error al limpiar el escáner:", error);
        });
      }
    };
  }, [onDetected]);

  const handleSkip = () => {
    setScanning(false);
    if (onSkip) {
      onSkip();
    }
  };

  return (
    <div className="qr-scanner-container">
      <div className="qr-scanner-content">
        <h2 className="qr-scanner-title">Escanea tu código QR</h2>
        <p className="qr-scanner-subtitle">
          La cámara se abrirá automáticamente. Apunta hacia el código QR.
        </p>

        <div id="qr-reader" className="qr-reader"></div>

        {error && (
          <div className="qr-error">
            <p>⚠️ {error}</p>
            <button
              onClick={handleSkip}
              className="btn-skip"
              style={{ marginTop: "10px" }}
            >
              Continuar sin QR
            </button>
          </div>
        )}

        {!error && (
          <div className="qr-scanner-footer">
            <p className="qr-help-text">
              💡 Mantén el código QR estable frente a la cámara
            </p>

            {onSkip && (
              <button onClick={handleSkip} className="btn-skip">
                Omitir este paso →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QRScannerScreen;
