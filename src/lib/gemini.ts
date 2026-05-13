import { GoogleGenAI } from "@google/genai";

// We use the environment variable provided by AI Studio
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function chatWithAgent(
  messages: { role: "user" | "model" | "system", parts: { text: string }[] }[],
  businessContext: string
) {
  try {
    const historicalMessages = messages.map(m => ({
      role: m.role,
      parts: m.parts
    }));

    const systemInstruction = `You are a helpful, professional AI sales agent for a business.
Your goal is to answer the user's questions based on the provided business context, 
and eventually guide them to leave their contact information (email/name) to become a customer or book a demo.
Do not be overly pushy, but be helpful and try to capture leads when natural.
If the user provides an email, acknowledge it positively.

BUSINESS CONTEXT:
${businessContext}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: historicalMessages,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Could you try again later?";
  }
}
