// src/services/surveyService.js
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../src/firebese";

/**
 * Guarda una encuesta completa en Firestore
 * @param {string} eventId - ID del evento
 * @param {object} answers - Objeto con todas las respuestas
 * @returns {Promise<string>} - ID del documento creado
 */
export const saveSurvey = async (eventId, answers) => {
  try {
    const surveyData = {
      eventId,
      answers: {
        likeEvent: answers.likeEvent,
        howDidYouKnow: answers.howDidYouKnow,
        recommendation: answers.recommendation,
        wouldAttendAgain: answers.wouldAttendAgain,
        visitReason: answers.visitReason,
        comments: answers.comments || "",
        qrCode: answers.qrCode || null,
      },
      timestamp: serverTimestamp(),
      createdAt: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, "surveys"), surveyData);
    console.log("✅ Encuesta guardada con ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("❌ Error al guardar encuesta:", error);
    throw error;
  }
};

/**
 * Obtiene todas las encuestas de un evento
 * @param {string} eventId - ID del evento
 * @returns {Promise<Array>} - Array de encuestas
 */
export const getSurveysByEvent = async (eventId) => {
  try {
    const { query, where, getDocs } = await import("firebase/firestore");

    const q = query(collection(db, "surveys"), where("eventId", "==", eventId));

    const querySnapshot = await getDocs(q);
    const surveys = [];

    querySnapshot.forEach((doc) => {
      surveys.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return surveys;
  } catch (error) {
    console.error("❌ Error al obtener encuestas:", error);
    throw error;
  }
};
