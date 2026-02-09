import { GoogleGenAI, Type } from "@google/genai";
import { SeoResult } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeSeo = async (url: string, content: string = '', targetKeywords: string = ''): Promise<SeoResult> => {
  const model = 'gemini-3-flash-preview';

  const prompt = `
    Act as a world-class SEO Expert and Technical Analyst. 
    Analyze the following website context.
    
    Target URL: ${url}
    ${targetKeywords ? `Target Keywords: ${targetKeywords}` : ''}
    ${content ? `Provided Content Snippet: ${content.substring(0, 5000)}...` : ''}

    Your task:
    1. Identify the likely niche and primary topic of this page/domain.
    2. Suggest high-value keywords based on the niche (infer search volume and difficulty based on general knowledge).
    3. Provide specific, actionable ranking strategies.
    4. Simulate technical SEO checks based on common best practices for this type of content (if content is provided, analyze it; otherwise, provide general best practices for the niche).
    5. Estimate an SEO score (0-100) based on the optimization level.

    Use the 'googleSearch' tool to find real-world context about this domain or niche if needed to provide accurate keyword difficulty and competitor info.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            url: { type: Type.STRING },
            overallScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            niche: { type: Type.STRING },
            keywords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  volume: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  relevance: { type: Type.NUMBER },
                }
              }
            },
            technicalChecks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ['pass', 'fail', 'warning'] },
                  details: { type: Type.STRING },
                }
              }
            },
            rankingStrategies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  impact: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                }
              }
            },
            competitors: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as SeoResult;

  } catch (error) {
    console.error("SEO Analysis failed", error);
    throw error;
  }
};
