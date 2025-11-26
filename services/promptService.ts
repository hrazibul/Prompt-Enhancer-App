import { GoogleGenAI } from "@google/genai";
import { WebhookResponse } from '../types';

/**
 * Enhances the prompt using the Google Gemini API.
 */
export const enhancePrompt = async (prompt: string, mode: string, apiKey: string): Promise<WebhookResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please enter your Gemini API Key.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    let systemInstruction = "You are an expert prompt engineer. Your goal is to rewrite the user's prompt to be more effective, clear, and detailed.";

    if (mode === 'mid') {
        systemInstruction += " Focus on structure, edge cases, and providing examples. Ideal for coding or complex reasoning tasks.";
    } else if (mode === 'high') {
        systemInstruction += " Use advanced chain-of-thought reasoning, define personas, strict output formats, and comprehensive constraints.";
    } else if (mode === 'creative') {
        systemInstruction += " Focus on descriptive language, vivid imagery, storytelling elements, and thinking outside the box. Encourage unique and imaginative angles.";
    } else if (mode === 'concise') {
        systemInstruction += " Focus on brevity, removing unnecessary fluff, using bullet points where appropriate, and getting straight to the point without losing essential meaning.";
    } else {
        systemInstruction += " Focus on clarity, grammar, and removing ambiguity.";
    }

    // Use gemini-2.5-flash for basic tasks and gemini-3-pro-preview for complex ones
    const modelName = (mode === 'mid' || mode === 'high' || mode === 'creative') ? 'gemini-3-pro-preview' : 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Original Prompt: "${prompt}"\n\nEnhance this prompt according to the system instructions. Return only the enhanced prompt text.`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response generated from the model.");
    }

    return { enhancedPrompt: text.trim() };

  } catch (error) {
    console.error("Error enhancing prompt:", error);
    throw new Error('Failed to enhance prompt. Please check your API key and try again.');
  }
};