export interface Destination {
  id: string;
  name: string;
  description: string;
  videoPrompt: string;
  placeholderUrl: string; // Fallback image while generating or if generation fails
}

export interface VideoState {
  url: string | null;
  isLoading: boolean;
  error: string | null;
}
