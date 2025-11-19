import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Vacancy, CandidateAnalysis, CandidateStatus, Recommendation } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const candidateSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    candidateName: { type: Type.STRING },
    language: { type: Type.STRING, enum: ['ES', 'EN'] },
    yearsExperienceTotal: { type: Type.NUMBER },
    yearsExperienceRelevant: { type: Type.NUMBER },
    educationLevelFound: { type: Type.STRING },
    skillsMatchPercentage: { type: Type.NUMBER, description: "0 to 100" },
    desirableSkillsIntensity: { type: Type.STRING, enum: ['Bajo', 'Medio', 'Alto'] },
    score: { type: Type.NUMBER, description: "Global score 0-100" },
    status: { type: Type.STRING, enum: ['Cumple', 'Casi cumple', 'No cumple'] },
    recommendation: { type: Type.STRING, enum: ['Entrevistar', 'Dudoso', 'No entrevistar'] },
    summary: { type: Type.STRING, description: "1-3 sentences explanation in Spanish" },
    missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: [
    "candidateName", "language", "yearsExperienceTotal", "yearsExperienceRelevant",
    "educationLevelFound", "skillsMatchPercentage", "desirableSkillsIntensity",
    "score", "status", "recommendation", "summary"
  ]
};

const globalRecommendationSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 5 specific, actionable recommendations for the recruiter based on the aggregate analysis."
        }
    }
}

export const analyzeCandidate = async (file: File, vacancy: Vacancy): Promise<CandidateAnalysis> => {
  const base64Data = await fileToGenericBase64(file);
  
  const prompt = `
    Act as an expert HR Recruiter. Analyze the attached CV against the following Vacancy requirements.
    
    VACANCY DETAILS:
    - Role: ${vacancy.roleType}
    - Min Experience: ${vacancy.minExperience} years
    - Min Education: ${vacancy.educationLevel}
    - Required Skills: ${vacancy.requiredSkills}
    - Desirable Skills: ${vacancy.desirableSkills}
    - Keywords: ${vacancy.keywords}

    INSTRUCTIONS:
    1. Extract candidate details (Name, Language, Experience, Education).
    2. Compare against vacancy requirements.
    3. Calculate a score (0-100) based on: Experience fit, Education fit, Mandatory Skills match, Desirable Skills match.
    4. Determine Status (Cumple, Casi cumple, No cumple).
    5. Determine Recommendation (Entrevistar, Dudoso, No entrevistar).
    6. Provide a short summary in Spanish (1-3 sentences).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
            { inlineData: { mimeType: file.type, data: base64Data } },
            { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: candidateSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const json = JSON.parse(text);
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      filename: file.name,
      ...json
    };

  } catch (error) {
    console.error("Error analyzing CV:", error);
    // Return a fallback error object
    return {
        id: Math.random().toString(36).substr(2, 9),
        filename: file.name,
        candidateName: "Error de Análisis",
        language: "ES",
        yearsExperienceTotal: 0,
        yearsExperienceRelevant: 0,
        educationLevelFound: "Desconocido",
        skillsMatchPercentage: 0,
        desirableSkillsIntensity: "Bajo",
        score: 0,
        status: CandidateStatus.NO_MATCH,
        recommendation: Recommendation.REJECT,
        summary: "Hubo un error procesando este archivo. Por favor revise el formato o intente de nuevo.",
        missingSkills: []
    };
  }
};

export const generateGlobalInsights = async (candidates: CandidateAnalysis[], vacancy: Vacancy): Promise<string[]> => {
    const summaryData = candidates.map(c => ({
        score: c.score,
        status: c.status,
        missing: c.missingSkills,
        experience: c.yearsExperienceRelevant
    }));

    const prompt = `
        Analyze these aggregate screening results for a vacancy of "${vacancy.title}" (${vacancy.roleType}).
        
        Data: ${JSON.stringify(summaryData)}
        
        Generate exactly 5 actionable recommendations for the recruiter in Spanish.
        Focus on:
        1. How many to interview and why.
        2. How to handle doubtful cases.
        3. Common skill gaps found.
        4. Potential adjustments to the vacancy requirements if pools are too small/large.
        5. Immediate next steps.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text: prompt }] },
            config: {
                responseMimeType: "application/json",
                responseSchema: globalRecommendationSchema
            }
        });
        
        const json = JSON.parse(response.text || '{"recommendations": []}');
        return json.recommendations || [];
    } catch (e) {
        console.error(e);
        return ["No se pudieron generar recomendaciones globales."];
    }
}

// Helper to convert File to raw base64 string (without data: prefix)
const fileToGenericBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:application/pdf;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
    reader.readAsDataURL(file);
  });
};