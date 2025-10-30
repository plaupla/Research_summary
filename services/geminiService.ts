
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A concise summary of the key findings and themes from the interview data."
    },
    recommendations: {
      type: Type.ARRAY,
      description: "A list of 3-5 actionable recommendations for a future study based on the provided data.",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ['summary', 'recommendations']
};


export const analyzeInterviewData = async (interviewText: string): Promise<AnalysisResult> => {
  if (!interviewText.trim()) {
    throw new Error("Interview data cannot be empty.");
  }

  const prompt = `
    You are an expert qualitative researcher. Your task is to analyze the provided interview data.
    Based on the text, provide a concise summary of the key findings and themes.
    Then, generate a list of 3-5 actionable recommendations for a future study.

    Interview Data:
    ---
    ${interviewText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.5,
      }
    });

    const jsonString = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Error analyzing interview data:", error);
    throw new Error("Failed to get analysis from the AI. Please check the console for more details.");
  }
};
