import { GoogleGenAI, Type, GenerateContentResponse, FunctionDeclaration } from "@google/genai";
import { PrdInputData, GeneratedPrd } from "../types";
import { GEMINI_MODEL, API_KEY_BILLING_DOCS_URL } from "../constants";

// Helper function to check if API key is selected and open dialog if not
async function ensureApiKeySelected(): Promise<boolean> {
  if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function' && typeof window.aistudio.openSelectKey === 'function') {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      alert('Please select an API key to proceed. A paid Google Cloud Project API key is required for advanced models.');
      // Assume success after opening dialog
      await window.aistudio.openSelectKey();
      // Assume success after opening dialog
      return true;
    }
    return true;
  }
  // Fallback for environments where window.aistudio is not available
  if (!process.env.API_KEY) {
    alert('API Key is not configured. Please ensure process.env.API_KEY is set or use the AI Studio environment.');
    return false;
  }
  return true;
}

export async function generatePrd(
  inputData: PrdInputData,
  abortSignal: AbortSignal
): Promise<GeneratedPrd> {
  const {
    competitorData,
    userFeedback,
    analyticsData,
    pastPrds,
    customPrompt,
    competitorDataWeight,
    userFeedbackWeight,
    analyticsDataWeight,
    pastPrdsWeight,
  } = inputData;

  if (!(await ensureApiKeySelected())) {
    throw new Error("API key not selected or available.");
  }

  // Create a new GoogleGenAI instance right before making an API call
  // to ensure it always uses the most up-to-date API key from the dialog.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `You are an expert Product Manager assistant. Your task is to analyze various inputs and generate a comprehensive, prioritized Product Requirements Document (PRD) in JSON format. The PRD should include a title, introduction, a list of features with detailed information, and a conclusion. Each feature must have:
- A clear 'featureName'
- A 'description'
- A numerical 'businessImpactScore' (1-10, 10 being highest), calculated by considering the provided input source weights.
- 'userStories' (array of strings)
- 'acceptanceCriteria' (array of strings)
- 'potentialKpis' (array of strings)
- 'risks' (array of strings)
- 'dependencies' (array of strings)
Also provide a 'summaryOfRisksAndDependencies' for the entire PRD.`;

  const promptContent = `
  Here's the fragmented data:

  --- Input Source Weighting (Higher value means more influence on business impact scoring) ---
  Competitor Data Weight: ${competitorDataWeight}/100
  User Feedback Weight: ${userFeedbackWeight}/100
  Analytics Data Weight: ${analyticsDataWeight}/100
  Past PRDs Weight: ${pastPrdsWeight}/100

  --- Competitor Feature Data ---
  ${competitorData || 'No competitor data provided.'}

  --- User Feedback Transcripts ---
  ${userFeedback || 'No user feedback provided.'}

  --- Analytics Dashboards Data ---
  ${analyticsData || 'No analytics data provided.'}

  --- Past PRDs / Documentation ---
  ${pastPrds || 'No past PRDs provided.'}

  --- Specific Request ---
  ${customPrompt}

  Please generate the PRD in JSON format according to the specified schema, prioritizing features based on business impact, taking into account the provided input source weights. Ensure all fields are populated.
  `;

  // Define the JSON response schema
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: 'The title of the Product Requirements Document.' },
      introduction: { type: Type.STRING, description: 'An introductory paragraph for the PRD, setting context and goals.' },
      features: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            featureName: { type: Type.STRING, description: 'The concise name of the feature.' },
            description: { type: Type.STRING, description: 'A detailed description of the feature, explaining its purpose and functionality.' },
            businessImpactScore: { type: Type.NUMBER, description: 'A score from 1 to 10 indicating the business impact of the feature, with 10 being the highest, considering the provided input source weights.' },
            userStories: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'A list of user stories for this feature, following the format "As a [user], I want to [action], so that [benefit]."'
            },
            acceptanceCriteria: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'A list of acceptance criteria for this feature, defining the conditions that must be met for the feature to be considered complete.'
            },
            potentialKpis: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'A list of potential Key Performance Indicators (KPIs) to measure the success and impact of this feature.'
            },
            risks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'A list of identified risks associated with the development or launch of this feature.'
            },
            dependencies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'A list of internal or external dependencies that must be resolved for this feature to be implemented successfully.'
            },
          },
          required: [
            'featureName', 'description', 'businessImpactScore',
            'userStories', 'acceptanceCriteria', 'potentialKpis',
            'risks', 'dependencies'
          ],
          propertyOrdering: [
            'featureName', 'description', 'businessImpactScore',
            'userStories', 'acceptanceCriteria', 'potentialKpis',
            'risks', 'dependencies'
          ]
        },
      },
      conclusion: { type: Type.STRING, description: 'A concluding summary for the PRD.' },
      summaryOfRisksAndDependencies: { type: Type.STRING, description: 'A high-level summary of all identified risks and dependencies across the PRD.' }
    },
    required: ['title', 'introduction', 'features', 'conclusion', 'summaryOfRisksAndDependencies'],
    propertyOrdering: ['title', 'introduction', 'features', 'summaryOfRisksAndDependencies', 'conclusion']
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: { parts: [{ text: promptContent }] },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 8192, // Increased max tokens for comprehensive PRD
      },
    });

    const jsonStr = response.text?.trim();

    if (!jsonStr) {
      throw new Error("Received empty response from Gemini API.");
    }
    console.log("Raw JSON response:", jsonStr);

    const prd: GeneratedPrd = JSON.parse(jsonStr);
    return prd;

  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log('PRD generation aborted by user.');
    } else {
      console.error("Error generating PRD:", error);
      if (error.message.includes("Requested entity was not found.")) {
        alert("API key error: Requested entity was not found. Please ensure your API key is correct and linked to a paid project, then try selecting it again.");
        if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
           // Fix: `openSelectKey` does not take any arguments. The dialog itself should provide the link.
           await window.aistudio.openSelectKey();
        }
      }
    }
    throw error;
  }
}