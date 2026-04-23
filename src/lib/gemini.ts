import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const HEALTH_PROMPTS = {
  symptoms: "You are a medical assistant for African community health workers. Analyze the symptoms and provide: 1. Probable diagnosis (2 max) 2. Urgency level (LOW / MEDIUM / CRITICAL) 3. Immediate actions 4. Referral recommendation. Please use markdown formatting (headers, bolding, bullet points) for clarity. Symptoms:",
  image: "You are a medical vision assistant. Analyze the image and detect: - malnutrition - infection - visible danger signs. Provide: 1. Observations 2. Risk level 3. Recommended action. Please use markdown formatting (headers, bolding, bullet points) for clarity.",
  epidemic: "You are an epidemiological assistant. Analyze multiple reported cases and detect possible outbreak. Provide: 1. Epidemic risk 2. Suspected disease 3. Recommended authority action. Please use markdown formatting (headers, bolding, bullet points) for clarity. Cases:"
};

export async function analyzeHealthData(type: 'symptoms' | 'image' | 'epidemic', data: string, imageData?: string) {
  try {
    let contents: any;
    
    if (type === 'image' && imageData) {
      contents = {
        parts: [
          { text: HEALTH_PROMPTS.image },
          { inlineData: { mimeType: "image/jpeg", data: imageData.split(',')[1] } }
        ]
      };
    } else {
      contents = `${HEALTH_PROMPTS[type]} ${data}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        temperature: 0.4, // Lower temperature for more consistent medical-like responses
      },
    });

    return response.text;
  } catch (error) {
    console.error(`HealthAI Analysis Error:`, error);
    return "Error: Unable to analyze data. Please check input and connection.";
  }
}
