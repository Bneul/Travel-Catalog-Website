import { Destination } from './types';

export const LANDING_PROMPT = "Cinematic slow-motion waves crashing on a dark sand beach at sunset, moody and atmospheric, photorealistic, 4k";

export const DESTINATIONS: Destination[] = [
  {
    id: 'japan',
    name: 'Japan',
    description: 'Tradition meets tomorrow in the land of the rising sun.',
    videoPrompt: 'Slow zoom on Himeji Castle framed by drifting cherry blossoms, cinematic lighting, 4k, photorealistic, serene atmosphere',
    placeholderUrl: 'https://picsum.photos/id/1018/1920/1080',
  },
  {
    id: 'portugal',
    name: 'Portugal',
    description: 'Golden shores and timeless tales etched in tile.',
    videoPrompt: 'Golden hour drone glide over Lisbon’s terracotta rooftops, warm sunlight, cinematic, high resolution, 4k',
    placeholderUrl: 'https://picsum.photos/id/1036/1920/1080',
  },
  {
    id: 'italy',
    name: 'Italy',
    description: 'La Dolce Vita tailored in pastel and stone.',
    videoPrompt: 'Positano’s pastel homes cascading to sea in golden hour light, cinematic, amalfi coast, 4k, photorealistic',
    placeholderUrl: 'https://picsum.photos/id/1028/1920/1080',
  },
  {
    id: 'spain',
    name: 'Spain',
    description: 'Passion and history woven into every archway.',
    videoPrompt: 'Slow dolly through the Alhambra’s intricate Moorish archways, cinematic lighting, detailed architecture, 4k',
    placeholderUrl: 'https://picsum.photos/id/1047/1920/1080',
  },
  {
    id: 'france',
    name: 'France',
    description: 'Elegance suspended between the mountains and the sea.',
    videoPrompt: 'Cinematic reveal of Eze village perched over the Mediterranean, dramatic cliffside, blue ocean, 4k, photorealistic',
    placeholderUrl: 'https://picsum.photos/id/1015/1920/1080',
  },
];
