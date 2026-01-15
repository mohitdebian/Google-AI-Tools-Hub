import { GoogleGenAI } from "@google/genai";
import { TOOLS } from "../constants";

// Safe initialization - in a real app, environment variables would be handled by build process.
// We use a dummy key check to prevent crashing if not present, though the prompt implies we should assume it's valid.
const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const getSmartRecommendation = async (userQuery: string): Promise<string> => {
  if (!ai) {
    return "API Key is missing. Please configure the application with a valid Google Gemini API Key to use the Smart Advisor.";
  }

  const model = 'gemini-3-flash-preview';
  
  const toolContext = TOOLS.map(t => `- ${t.name} (${t.slug}): ${t.description}. Best for: ${t.bestFor.join(', ')}.`).join('\n');

  const systemInstruction = `
    You are an expert advisor for Google's AI Ecosystem.
    Your goal is to recommend the single best tool from the list below based on the user's query.
    
    Available Tools:
    ${toolContext}

    Rules:
    1. Return ONLY the JSON object. No markdown formatting.
    2. The JSON must match this schema: { "recommendedSlug": "string", "reasoning": "string" }
    3. If the user asks about something unrelated, politely steer them to a relevant tool or say you don't know, mapping to 'gemini-advanced' as a fallback.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json"
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback response structure
    return JSON.stringify({
      recommendedSlug: 'gemini-advanced',
      reasoning: "I'm having trouble connecting to the brain right now, but Gemini Advanced is usually a good place to start for general queries."
    });
  }
};
