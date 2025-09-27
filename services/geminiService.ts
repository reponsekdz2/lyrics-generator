
import { GoogleGenAI, Type } from "@google/genai";
import { LyricLine } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateLyrics = async (theme: string): Promise<LyricLine[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Please set the API_KEY environment variable.");
  }

  try {
    const prompt = `Generate lyrics for a song with the theme: '${theme}'. The lyrics should be suitable for a music video. Provide the output as a valid JSON object.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lyrics: {
              type: Type.ARRAY,
              description: "An array of lyric lines.",
              items: {
                type: Type.OBJECT,
                properties: {
                  text: {
                    type: Type.STRING,
                    description: "The text of the lyric line."
                  },
                  duration: {
                    type: Type.NUMBER,
                    description: "The estimated duration in seconds for the line to be sung."
                  }
                },
                required: ["text", "duration"]
              }
            }
          },
          required: ["lyrics"]
        }
      }
    });

    const jsonText = response.text.trim();
    
    // Sometimes the model wraps the JSON in ```json ... ```, so we need to clean it.
    const cleanedJsonText = jsonText.replace(/^```json\s*|```$/g, '');

    const parsed = JSON.parse(cleanedJsonText);
    
    if (parsed.lyrics && Array.isArray(parsed.lyrics)) {
        // Validate the structure of the lyrics array
        return parsed.lyrics.filter(
            (line: any): line is LyricLine => 
            typeof line.text === 'string' && typeof line.duration === 'number'
        );
    } else {
        throw new Error("Invalid format received from AI. Expected a 'lyrics' array.");
    }

  } catch (error) {
    console.error("Error generating lyrics:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate lyrics: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI.");
  }
};
