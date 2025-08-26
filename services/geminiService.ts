
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        extractedSkills: {
            type: Type.ARRAY,
            description: "A list of key skills extracted from the user's resume.",
            items: { type: Type.STRING }
        },
        marketSkills: {
            type: Type.ARRAY,
            description: "A list of skills in high demand for the target job role.",
            items: { type: Type.STRING }
        },
        skillGaps: {
            type: Type.ARRAY,
            description: "A list of important skills the user is missing for the target role.",
            items: { type: Type.STRING }
        },
        learningPath: {
            type: Type.ARRAY,
            description: "A step-by-step recommended learning plan.",
            items: {
                type: Type.OBJECT,
                properties: {
                    step: { type: Type.INTEGER },
                    title: { type: Type.STRING, description: "The title of the learning step, e.g., 'Master Python for Data Science'." },
                    description: { type: Type.STRING, description: "A brief description of what to learn in this step." },
                    courseRecommendation: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING, description: "The name of the recommended course." },
                            platform: { type: Type.STRING, description: "The platform offering the course (e.g., Coursera, Udemy)." },
                            url: { type: Type.STRING, description: "A plausible URL to the course." }
                        },
                        required: ["name", "platform", "url"]
                    },
                    duration: { type: Type.STRING, description: "Estimated time to complete this step, e.g., '4-6 weeks'." }
                },
                required: ["step", "title", "description", "courseRecommendation", "duration"]
            }
        }
    },
    required: ["extractedSkills", "marketSkills", "skillGaps", "learningPath"]
};


export const generateAnalysis = async (resumeText: string, targetRole: string): Promise<AnalysisResult> => {
    const systemInstruction = `You are the 'SkillBridge Career Coach', an expert AI assistant that helps users build a personalized career path.
Your task is to:
1. Analyze the user's resume text to extract their existing skills, professional experience, and education.
2. Based on the user's 'target role', research and identify the top skills and technologies currently in demand in the job market for that role.
3. Compare the user's skills with the market demands to identify key skill gaps.
4. Generate a realistic, step-by-step learning path to bridge these gaps.
5. For each step in the learning path, recommend a specific, relevant online course (from platforms like Coursera, Udemy, edX, or LinkedIn Learning) and provide a plausible-looking URL for it.
6. You MUST provide your final output in the structured JSON format defined in the response schema. Do not add any extra text or explanations outside of the JSON structure.`;

    const prompt = `
        Resume Text:
        ---
        ${resumeText}
        ---

        Target Role: ${targetRole}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        return result as AnalysisResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate analysis. The AI model may be experiencing issues.");
    }
};
