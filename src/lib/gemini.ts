// src/lib/gemini.ts

import { GoogleGenAI } from '@google/genai';

// FINAL FIX: Ab NEXT_PUBLIC_ se uthaega (jo humne .env.local mein rakha hai)
const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY; 

if (!apiKey) {
    // Agar key nahi mili, toh error throw karega
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
}

// GoogleGenAI client ko initialize karo
const ai = new GoogleGenAI({ apiKey });

/**
 * Gemini ko prompt dekar pitch generate karwaao.
 */
export async function generatePitch(idea: string): Promise<string> {
    const prompt = `
        You are an expert pitch deck generator for hackathon teams.
        Your task is to generate a compelling and structured 60-second pitch 
        for the given product idea.

        The pitch MUST be structured with these mandatory sections:
        1.  **The Problem**: A single sentence clearly stating the user pain point.
        2.  **The Solution**: A single sentence on how the product solves the problem.
        3.  **The Product/Features**: A short bulleted list (max 3 points) of key features.
        4.  **The Market/Impact**: A brief statement on who needs this and the potential impact.
        5.  **The Ask**: A confident closing line, asking for the win/support.

        Generate the pitch based on this idea: "${idea}"
        Ensure the output is clean, formatted using Markdown, and includes ONLY the pitch text. 
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: "You are a concise and professional hackathon pitch generator.",
            },
        });

        // Typescript fix: response.text ko String() mein wrap kiya
        const pitchText = String(response.text); 

        return pitchText.trim(); 
        
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Error generating pitch. Please check your Gemini API key or try again.";
    }
}