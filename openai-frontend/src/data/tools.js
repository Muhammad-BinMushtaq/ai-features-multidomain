import { BookOpen, BriefcaseBusiness, Code2, Image, Music2, PenLine, Sparkles, UserRound } from 'lucide-react';

export const tools = {
  story: {
    name: 'Write cinematic stories',
    nav: 'Stories',
    icon: BookOpen,
    promptLabel: 'Story direction',
    headline: 'Turn a spark into a world readers can feel.',
    description: 'Shape scenes, lore, short fiction, and plot twists with a studio that understands tone, pacing, and atmosphere.',
    suggestions: ['Sci-fi', 'Noir', 'Emotional', 'Horror', 'Plot twist', 'Mythic'],
    seed: 'Write a tense sci-fi story about a cartographer mapping dreams.',
  },
  poem: {
    name: 'Turn emotions into poetry',
    nav: 'Poetry',
    icon: PenLine,
    promptLabel: 'Feeling or theme',
    headline: 'Find the words for what is hard to say.',
    description: 'Create modern verse, spoken word, lyrical fragments, and emotional language with restraint and resonance.',
    suggestions: ['Minimal', 'Romantic', 'Melancholic', 'Cinematic', 'Hopeful', 'Surreal'],
    seed: 'Write a modern poem about human creativity in the age of AI.',
  },
  code: {
    name: 'Draft useful code faster',
    nav: 'Code',
    icon: Code2,
    promptLabel: 'What should be built?',
    headline: 'Move from idea to implementation without losing momentum.',
    description: 'Generate clean functions, components, snippets, algorithms, and concise technical explanations.',
    suggestions: ['React', 'JavaScript', 'Python', 'API client', 'Refactor', 'Explain'],
    seed: 'Generate a clean JavaScript debounce utility with usage examples.',
  },
  business: {
    name: 'Discover your next startup idea',
    nav: 'Ideas',
    icon: BriefcaseBusiness,
    promptLabel: 'Market or opportunity',
    headline: 'See sharper opportunities before everyone else does.',
    description: 'Explore startup concepts, positioning angles, product ideas, and market narratives you can actually use.',
    suggestions: ['Startup', 'B2B', 'Luxury', 'Creator economy', 'Healthcare', 'Sustainability'],
    seed: 'Generate five premium AI business ideas for solo creators.',
  },
  character: {
    name: 'Build unforgettable characters',
    nav: 'Characters',
    icon: UserRound,
    promptLabel: 'Character concept',
    headline: 'Give your characters motive, tension, and texture.',
    description: 'Create heroes, villains, companions, bios, flaws, backstories, visual details, and emotional arcs.',
    suggestions: ['Hero', 'Villain', 'Cyberpunk', 'Fantasy', 'Anti-hero', 'Backstory'],
    seed: 'Create a cyberpunk anti-hero with a tragic secret and a sharp visual identity.',
  },
  scene: {
    name: 'Create an AI scene',
    nav: 'Scene Lab',
    icon: Sparkles,
    promptLabel: 'Scene idea',
    headline: 'Generate story, artwork, and soundtrack in one flow.',
    description: 'Build a connected creative scene with a written treatment, image concept, and soundtrack direction.',
    suggestions: ['Rainy city', 'Space opera', 'Dreamlike', 'Dark fantasy', 'Luxury', 'Trailer mood'],
    seed: 'Create a cinematic scene about a pianist performing in a floating city during a meteor storm.',
  },
  image: {
    name: 'Create visual artwork',
    nav: 'Artwork',
    icon: Image,
    promptLabel: 'Visual prompt',
    headline: 'Turn words into a visual direction.',
    description: 'Generate poster concepts, scene artwork, character portraits, and visual mood boards.',
    suggestions: ['Poster', 'Portrait', 'Wide shot', 'Film still', 'Editorial', 'Monochrome'],
    seed: 'A cinematic poster for a startup that turns memories into architectural spaces.',
  },
  music: {
    name: 'Compose a soundtrack brief',
    nav: 'Soundtrack',
    icon: Music2,
    promptLabel: 'Mood and scene',
    headline: 'Give every story a sound.',
    description: 'Create soundtrack prompts and music generation briefs for stories, scenes, and trailers.',
    suggestions: ['Ambient', 'Trailer', 'Piano', 'Dark synth', 'Hopeful', 'Minimal'],
    seed: 'A quiet cinematic soundtrack for a lonely astronaut watching Earth disappear behind clouds.',
  },
};

export const toolOrder = ['story', 'poem', 'code', 'business', 'character', 'scene', 'image', 'music'];

export const templates = [
  { title: 'Horror Story', tool: 'story', prompt: 'Write the opening scene of a psychological horror story set in a silent luxury apartment building.' },
  { title: 'Startup Pitch', tool: 'business', prompt: 'Create a crisp startup pitch for an AI product that helps freelancers package and sell their expertise.' },
  { title: 'Anime Character', tool: 'character', prompt: 'Create an anime character with a striking silhouette, emotional wound, rival, and visual motif.' },
  { title: 'Sci-Fi Scene', tool: 'scene', prompt: 'Create a sci-fi scene where cities migrate across oceans to follow clean weather.' },
  { title: 'YouTube Script', tool: 'story', prompt: 'Write a cinematic YouTube script intro about why creativity feels different in the age of AI.' },
  { title: 'Product Description', tool: 'business', prompt: 'Write a premium product description for a minimalist AI notebook for founders and writers.' },
];

export const themes = ['noir', 'light', 'luxury', 'cyber', 'mono'];
export const creativityModes = ['Conservative', 'Balanced', 'Creative', 'Wild'];
export const quickActions = ['Rewrite', 'Expand', 'Simplify', 'Make cinematic', 'Make emotional', 'Add plot twist', 'Continue writing'];
