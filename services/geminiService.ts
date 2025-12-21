
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AssistantTask, InputImage } from '../types';

const getAI = () => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const getPromptForTask = (task: AssistantTask, text: string, customPrompt?: string): string => {
    switch (task) {
        case AssistantTask.Summarize:
            return `Provide a concise, easy-to-read summary of the following text. Use bullet points for key takeaways if applicable:\n\n---\n${text}\n---`;
        case AssistantTask.ELI5:
            return `Explain the core ideas of the following text as if you were talking to a curious five-year-old child:\n\n---\n${text}\n---`;
        case AssistantTask.KeyConcepts:
            return `Identify and list the key concepts, terms, and main ideas from the following text. For each concept, provide a brief one-sentence explanation:\n\n---\n${text}\n---`;
        case AssistantTask.AskQuestion:
             const promptText = customPrompt || text;
            return `Using the provided text and/or image as context (if available), answer the following question. If the context is not relevant, answer the question to the best of your ability. Question: "${promptText}"`;
        default:
            throw new Error('Unknown task');
    }
}

export const runAssistant = async (
    task: AssistantTask,
    text: string,
    image: InputImage | null,
    customPrompt?: string
): Promise<string> => {
    const ai = getAI();
    const model = 'gemini-2.5-flash';
    const prompt = getPromptForTask(task, text, customPrompt);
    
    const contentParts: any[] = [];
    
    if (image) {
        contentParts.push({
            inlineData: {
                data: image.base64,
                mimeType: image.mimeType,
            },
        });
    }

    contentParts.push({ text: prompt });

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: model,
            contents: [{ parts: contentParts }],
        });

        if (response && response.text) {
             return response.text;
        } else {
            throw new Error("Received an empty response from the API.");
        }
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to get a response from the Gemini API. Please check your connection and API key.");
    }
};
