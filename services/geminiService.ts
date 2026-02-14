
import { GoogleGenAI } from "@google/genai";

export const getFinancialInsight = async (data: any) => {
  try {
    // Inicialización dentro de la función para asegurar que el proceso tenga la clave disponible
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analiza los siguientes datos financieros de la Dirección de Turismo de Puerto Gaitán y proporciona un resumen ejecutivo corto (3 párrafos) sobre el estado de la ejecución, alertas de sub-ejecución y recomendaciones estratégicas.
      
      Datos del mes: ${JSON.stringify(data)}
      
      Reglas:
      1. Sé profesional y directo.
      2. Usa terminología financiera (compromisos, apropiaciones, saldos).
      3. Destaca si hay alguna meta con ejecución física o financiera crítica.`,
      config: {
        temperature: 0.7,
        topP: 0.8
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error al generar el análisis inteligente. Por favor, intente de nuevo más tarde.";
  }
};
