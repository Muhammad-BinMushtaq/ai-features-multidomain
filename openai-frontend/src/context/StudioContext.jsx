import { useState } from 'react';
import { creativityModes, tools } from '../data/tools';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateText } from '../services/groq';
import { generateFluxImage } from '../services/flux';
import { generateSdxlImage } from '../services/sdxl';
import { generateTrack } from '../services/tracks';
import { StudioContext } from './studio';

export function StudioProvider({ children }) {
  const [view, setView] = useState('landing');
  const [activeTool, setActiveTool] = useState('story');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [media, setMedia] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [cinematicMode, setCinematicMode] = useState(false);
  const [theme, setTheme] = useLocalStorage('creative-studio-theme', 'noir');
  const [history, setHistory] = useLocalStorage('creative-studio-history', []);
  const [favorites, setFavorites] = useLocalStorage('creative-studio-favorites', []);
  const [creativity, setCreativity] = useState(creativityModes[2]);

  const tool = tools[activeTool];

  const openTool = (toolId, nextPrompt = '') => {
    setActiveTool(toolId);
    setPrompt(nextPrompt || tools[toolId].seed);
    setResult('');
    setMedia(null);
    setView('workspace');
  };

  const remember = (entry) => {
    setHistory((items) => [{ id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...entry }, ...items].slice(0, 24));
  };

  const generate = async (action = '') => {
    setIsGenerating(true);
    setResult('');
    setMedia(null);
    setView('workspace');

    try {
      const basePrompt = action ? `${prompt}\n\nExisting output:\n${result}` : prompt;
      const text = await generateText({ prompt: basePrompt, tool, creativity, action });
      setResult(text);
      remember({ tool: activeTool, prompt, result: text, media: null });
      return text;
    } finally {
      setIsGenerating(false);
    }
  };

  const generateScene = async () => {
    setIsGenerating(true);
    setResult('');
    setMedia(null);
    setView('workspace');

    try {
      const scenePrompt = prompt || tools.scene.seed;
      const story = await generateText({ prompt: `Create a cinematic scene treatment, image prompt, and soundtrack direction for: ${scenePrompt}`, tool: tools.scene, creativity });
      const [image, track] = await Promise.all([
        generateFluxImage(`Cinematic scene artwork, premium film still, ${scenePrompt}`),
        generateTrack(`Cinematic soundtrack, ${scenePrompt}`),
      ]);
      const nextMedia = { image, track, mode: 'scene' };
      setResult(story);
      setMedia(nextMedia);
      remember({ tool: activeTool, prompt: scenePrompt, result: story, media: nextMedia });
      return story;
    } finally {
      setIsGenerating(false);
    }
  };

  const generateArtwork = async (kind = 'artwork') => {
    const source = result || prompt || tool.seed;
    const imagePrompt = {
      portrait: `Premium character portrait based on this profile: ${source}`,
      story: `Cinematic story artwork based on this scene: ${source}`,
      poster: `Cinematic poster, premium typography, based on: ${source}`,
      artwork: source,
    }[kind];

    const image = kind === 'poster' ? await generateSdxlImage(imagePrompt) : await generateFluxImage(imagePrompt);
    setMedia((current) => ({ ...(current || {}), image, mode: kind }));
  };

  const generateSoundtrack = async () => {
    const track = await generateTrack(`Create a cinematic soundtrack for: ${result || prompt}`);
    setMedia((current) => ({ ...(current || {}), track }));
  };

  const toggleFavorite = () => {
    if (!result) return;
    const exists = favorites.some((item) => item.result === result);
    if (exists) {
      setFavorites((items) => items.filter((item) => item.result !== result));
      return;
    }
    setFavorites((items) => [{ id: crypto.randomUUID(), tool: activeTool, prompt, result, media, createdAt: new Date().toISOString() }, ...items]);
  };

  const value = {
    activeTool,
    cinematicMode,
    creativity,
    favorites,
    focusMode,
    generate,
    generateArtwork,
    generateScene,
    generateSoundtrack,
    history,
    isGenerating,
    media,
    openTool,
    prompt,
    result,
    setActiveTool,
    setCinematicMode,
    setCreativity,
    setFocusMode,
    setMedia,
    setPrompt,
    setResult,
    setTheme,
    setView,
    theme,
    toggleFavorite,
    tool,
    view,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}
