
import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIRecommendation = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is looking for stone/tiles advice. Here is our catalogue: ${JSON.stringify(PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, apps: p.applications })))}. User Query: "${userQuery}"`,
      config: {
        systemInstruction: "You are StoneBot, a premium marble and tiles expert. Recommend 1-3 specific products from the catalogue and explain why. Keep it concise, professional, and persuasive. Format as markdown.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return "I'm having trouble connecting to my knowledge base right now. Please feel free to browse our catalogue or contact our experts directly!";
  }
};
