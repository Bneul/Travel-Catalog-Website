import { GoogleGenAI } from "@google/genai";

// Helper to wait
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateVeoVideo = async (prompt: string): Promise<string> => {
  try {
    // 1. Initialize client with environment key (injected by window.aistudio)
    // We recreate the instance to ensure we capture the latest key if it changed.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // 2. Start generation operation
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p', // 720p is standard for the fast-preview model
        aspectRatio: '16:9'
      }
    });

    // 3. Poll for completion
    // The loop checks every 5 seconds.
    while (!operation.done) {
      await wait(5000); // 5s polling interval
      operation = await ai.operations.getVideosOperation({ operation: operation });
      console.log('Video generation status:', operation.metadata);
    }

    // 4. Extract URI
    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!videoUri) {
      throw new Error("No video URI returned from Veo generation.");
    }

    // 5. Append API Key for playback access (required for Veo URIs)
    // Note: In a production app, you might proxy this. Here we append the key directly.
    return `${videoUri}&key=${process.env.API_KEY}`;

  } catch (error) {
    console.error("Veo generation failed:", error);
    throw error;
  }
};
