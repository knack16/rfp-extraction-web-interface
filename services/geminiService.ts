
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        general_info: {
            type: Type.OBJECT,
            properties: {
                bid_submission_date: { type: Type.STRING, description: "The last date for bid submission in YYYY-MM-DD format. If not found, use null.", nullable: true },
                pre_bid_meeting_date: { type: Type.STRING, description: "The date of the pre-bid meeting in YYYY-MM-DD format. If not found, use null.", nullable: true },
                emd_value_in_inr: { type: Type.NUMBER, description: "The Earnest Money Deposit (EMD) value in Indian Rupees (INR). Should be a number. If not found, use null.", nullable: true },
            }
        },
        brief_scope_of_work: { type: Type.STRING, description: "A brief summary of the overall scope of work." },
        security_scope_of_work: { type: Type.STRING, description: "A detailed summary of the specific security-related scope of work." },
        deployment_model: { type: Type.STRING, description: "The deployment model. Must be one of: 'onsite', 'remote', 'hybrid', or 'not_specified'." },
        manpower_expectation: { type: Type.STRING, description: "A summary of manpower or team requirements mentioned." },
        compliance_requirement: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of all compliance requirements mentioned." },
        audit_certifications: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of all required audits or certifications (e.g., ISO 27001, SOC 2)." },
        sla_and_penalties: { type: Type.STRING, description: "A summary of Service Level Agreements (SLAs) and associated penalties." },
        payment_terms: { type: Type.STRING, description: "A summary of the payment terms and conditions." },
    }
};

const systemInstruction = `You are an expert security analyst specializing in parsing Request for Proposal (RFP) documents. Your task is to carefully read the provided RFP text and extract specific information into a structured JSON format. 
- Adhere strictly to the provided JSON schema.
- For dates, provide them in YYYY-MM-DD format. If a date is not found, the value should be null.
- For numerical values like EMD, extract only the number. If not found, the value should be null.
- For lists, extract each item as a separate string in the array.
- For text fields, provide a concise but comprehensive summary based on the document. If no information is found for a field, use a clear statement like "Not specified in the document."
- Ensure the 'deployment_model' is one of the specified enum values.`;


export const analyzeRfpText = async (text: string): Promise<AnalysisResult> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Please analyze the following RFP document text:\n\n---\n\n${text}`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.2,
            },
        });

        const jsonString = response.text;
        const parsedResult = JSON.parse(jsonString);

        // Post-processing
        const emdValue = parsedResult.general_info?.emd_value_in_inr;
        if (typeof emdValue === 'number' && emdValue > 0) {
            parsedResult.general_info.bid_value_in_inr = parseFloat((emdValue / 0.03).toFixed(2));
        } else {
            parsedResult.general_info.bid_value_in_inr = null;
        }

        return parsedResult as AnalysisResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error && error.message.includes('SAFETY')) {
            throw new Error("The request was blocked due to safety settings. The document might contain sensitive content.");
        }
        throw new Error("Failed to get a valid analysis from the AI model.");
    }
};
