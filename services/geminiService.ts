import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLinkedInContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    if (error instanceof Error) {
      return `An error occurred while generating content: ${error.message}`;
    }
    return "An unknown error occurred while generating content.";
  }
};

export const generateContentWithImage = async (
  prompt: string,
  base64Image: string,
  mimeType: string
): Promise<string> => {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };
    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content with image:", error);
    if (error instanceof Error) {
      return `An error occurred while generating content: ${error.message}`;
    }
    return "An unknown error occurred while generating content.";
  }
};
