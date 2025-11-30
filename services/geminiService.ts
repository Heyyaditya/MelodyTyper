import { GoogleGenAI, Type, Schema } from "@google/genai";
import { NoteData, SongAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    melody: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          pitch: { type: Type.STRING, description: "Musical note name (e.g., C4, F#5)" },
          startTime: { type: Type.NUMBER, description: "Start time in seconds from beginning of audio" },
          duration: { type: Type.NUMBER, description: "Duration of the note in seconds" }
        },
        required: ["pitch", "startTime", "duration"]
      }
    },
    key: { type: Type.STRING, description: "Musical key of the song (e.g., C Major)" },
    tempo: { type: Type.NUMBER, description: "BPM of the song" }
  },
  required: ["melody", "key", "tempo"]
};

export const analyzeAudio = async (base64Audio: string, mimeType: string): Promise<SongAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio
            }
          },
          {
            text: "Listen to this audio carefully. Extract the main melody line. Convert it into a sequence of musical notes. Identify the Key and Tempo. Return valid JSON adhering to the schema."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are an expert music transcriber. Transcribe the main melody accurately. Ensure pitches are within the C3 to E5 range if possible, as these map to the QWERTY keyboard."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as SongAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze song.");
  }
};