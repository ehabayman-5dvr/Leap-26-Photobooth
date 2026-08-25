import { GoogleGenAI } from "@google/genai";
import { CareerData, EraData, FaceDetectionResult } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

const DASHBOARD_API_URL = "https://ai-photobooth-dashboard.vercel.app/api/projects/f7da34cf-40b9-4b51-bbfd-81d45cd0339e/generate";
/**
 * Increments the generated images count on the dashboard
 */
const incrementGeneratedCount = async () => {
  try {
    const response = await fetch(DASHBOARD_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    if (!response.ok) {
      console.warn(`[Dashboard] Failed to increment count: ${response.status} ${response.statusText}`);
    } else {
      console.log('[Dashboard] Successfully incremented generation count');
    }
  } catch (error) {
    console.error('[Dashboard] Error calling increment API:', error);
  }
};

export interface GenerationResult {
  image: string;
  prompt: string;
}

/**
 * Builds a refined subject description block using detected faces,
 * enforcing authentic identity preservation, faithful clothing preservation with subtle futuristic glimpses,
 * standing postures, and environmental lighting adjustment.
 */
const buildSubjectDescription = (faceData: FaceDetectionResult, career: CareerData): string => {
  const { maleCount = 0, femaleCount = 0, totalPeople = 1 } = faceData;
  const lines: string[] = [];

  // Determine gender phrasing
  let subjectSummary = '';
  if (maleCount > 0 && femaleCount > 0) {
    const menPart = maleCount === 1 ? '1 man' : `${maleCount} men`;
    const womenPart = femaleCount === 1 ? '1 woman' : `${femaleCount} women`;
    subjectSummary = `${menPart} and ${womenPart} (${totalPeople} people total)`;
  } else if (maleCount > 0) {
    subjectSummary = maleCount === 1 ? '1 man' : `${maleCount} men`;
  } else if (femaleCount > 0) {
    subjectSummary = femaleCount === 1 ? '1 woman' : `${femaleCount} women`;
  } else {
    subjectSummary = totalPeople === 1 ? '1 person' : `${totalPeople} people`;
  }

  lines.push(`SUBJECT IDENTIFICATION & TRANSFORMATION:`);
  lines.push(`- The reference photo contains ${subjectSummary}. Transform ${totalPeople === 1 ? 'this exact individual' : 'these exact individuals'} into successful, visionary professionals in this field.`);
  lines.push(`- Strictly preserve every subject's authentic facial identity, face structure, eye shape, nose, lips, natural skin tone, and approximate age. Do not stylize, alter facial features, or replace with generic faces.`);

  // Clothing & Hairstyle Preservation
  lines.push(`\nCLOTHING & APPEARANCE PRESERVATION:`);
  lines.push(`- CLOTHING PRESERVATION: Faithfully preserve each subject's actual clothing and outfit type from the reference photo (e.g., if wearing a t-shirt, casual shirt, jacket, hoodie, suit, or traditional attire, maintain that exact garment category and base style). Do NOT change or replace the clothing type with unrequested garments (e.g. do NOT turn a t-shirt or casual shirt into a traditional robe, suit, or uniform unless already worn in the reference photo). Apply only subtle, clean modern tech-professional refinement and crisp tailoring with subtle futuristic glimpses, avoiding exaggerated sci-fi armor, fantasy costumes, or glowing bodysuits.`);
  lines.push(`- HAIR & HEADWEAR PRESERVATION: Faithfully preserve each subject's head appearance exactly as seen in the reference photo. If a subject has visible hair, preserve their natural hair style, texture, length, and color without adding any head covering. If a subject is wearing a hijab or head covering in the reference photo, preserve their head covering style and coverage faithfully.`);

  // Body Posture & Individuality
  lines.push(`\nBODY POSTURE & INDIVIDUALITY:`);
  lines.push(`- All primary subjects MUST be standing naturally with confident, dignified professional posture.`);
  if (totalPeople > 1) {
    lines.push(`- Provide natural individuality in standing poses, arm positions, and gaze directions among the group to create a dynamic, authentic team composition (not rigid or identical poses).`);
  }

  // Lighting Harmonization
  lines.push(`\nLIGHTING HARMONIZATION:`);
  lines.push(`- Seamlessly adjust the lighting on the subject(s) to match the ambient illumination and subtle reflections of the futuristic environment's screens and holographic interfaces, while preserving accurate, natural skin tones.`);

  return lines.join('\n');
};

export const generateHistoricalImage = async (
  base64Image: string,
  career: CareerData,
  faceData: FaceDetectionResult
): Promise<GenerationResult> => {
  const ai = getAiClient();
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

  // 1. Build detailed subject description from face detection data
  const subjectDescription = buildSubjectDescription(faceData, career);

  // 2. Construct Unified Prompt
  const prompt = career.promptInstructions
    .replace(/\{\{SUBJECT_DESCRIPTION\}\}/g, subjectDescription);

  console.log("------------------- GENERATED PROMPT -------------------");
  console.log(prompt);
  console.log("--------------------------------------------------------");

  // Using raw object structure to bypass potential TS mismatches with the SDK
  const safetySettings: any[] = [
    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
    { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' }
  ];

  const requestConfig: any = {
    temperature: 0.5,
    // @ts-ignore
    imageConfig: {
      aspectRatio: "2:3",
      resolution: '1K'
    },
    safetySettings: safetySettings
  };

  try {
    // 4. Send to Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      config: requestConfig,
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: cleanBase64
              }
            },
            { text: prompt }
          ]
        }
      ]
    });

    // Extract image from response
    const candidate = response.candidates?.[0];
    if (candidate) {
      if (candidate.finishReason !== 'STOP') {
        console.warn('Gemini Generation Warning: Finish Reason:', candidate.finishReason);
      }

      for (const part of candidate.content?.parts || []) {
        if (part.inlineData) {
          // Increment dashboard count after successful generation
          incrementGeneratedCount();

          return {
            image: `data:image/jpeg;base64,${part.inlineData.data}`,
            prompt: prompt
          };
        }
      }
    }

    console.error('Gemini No Image Generated. Response:', JSON.stringify(response, null, 2));
    throw new Error("No image generated");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

export const generateCareerImage = generateHistoricalImage;

