import { GoogleGenAI, Type } from "@google/genai";

/**
 * Gemini AI Service
 * 
 * Provides AI-powered task analysis, breakdown, and "lazy strategy" generation.
 */

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is missing. Please set it in your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

/**
 * Breaks a high-level task into small, manageable subtasks and provides a lazy strategy.
 */
export async function breakDownTask(taskTitle: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a "Laziness Consultant". For the task "${taskTitle}", provide:
      1. A list of 3-5 tiny subtasks (5-10 mins each).
      2. A "Lazy Strategy" - a one-sentence tip on how to complete this with the absolute minimum energy.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                },
                required: ["title"],
              },
            },
            strategy: { type: Type.STRING },
          },
          required: ["subtasks", "strategy"],
        },
      },
    });

    if (!response.text) return { subtasks: [], strategy: "" };
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error breaking down task:", error);
    return { subtasks: [], strategy: "" };
  }
}

/**
 * Generates a single energy-saving tip for a given task.
 */
export async function generateEnergySavingStrategy(taskTitle: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a "Laziness Consultant". For the task "${taskTitle}", provide a "Lazy Strategy" - a one-sentence tip on how to complete this with the absolute minimum energy (e.g., "Do it while watching TV", "Use a template", "Just do the first paragraph and stop").`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strategy: { type: Type.STRING },
          },
          required: ["strategy"],
        },
      },
    });

    if (!response.text) return "";
    const data = JSON.parse(response.text);
    return data.strategy;
  } catch (error) {
    console.error("Error getting lazy strategy:", error);
    return "";
  }
}

/**
 * Analyzes behavior to detect potential procrastination patterns.
 */
export async function detectProcrastination(behaviorData: any) {
  // Mocking for now, could be used to suggest a break or a "stupidly easy" task
  return "It looks like you're avoiding high-energy tasks. How about one 5-minute easy win?";
}
