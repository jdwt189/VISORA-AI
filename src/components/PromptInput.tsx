"use client";

import React, { useState, useEffect } from 'react';

const STYLES = [
  {
    name: 'Custom',
    prompt: '',
  },
  {
    name: 'Aesthetic Lifestyle',
    prompt: 'A cinematic, aesthetic lifestyle shot of a cozy, sunlit minimalist apartment morning scene. A steaming cup of coffee on a wooden table next to a soft linen throw and some green plants. 8k, highly detailed, soft focus background.',
  },
  {
    name: 'Epic Adventure Travel',
    prompt: 'An epic, cinematic travel shot of a lone traveler standing on a rugged mountain peak at sunset, looking out over a sea of clouds and distant snow-capped mountains. Dramatic orange and purple sky, 8k resolution, professional photography.',
  },
  {
    name: 'Editorial Fashion',
    prompt: 'A sleek, high-end fashion editorial shot of a model wearing avant-garde metallic clothing standing in a rainy city street at night. Vibrant neon signs reflecting in the wet pavement, futuristic aesthetic, 8k.',
  },
  {
    name: 'Professional Educational',
    prompt: 'A clean, professional studio shot of a modern, minimalist home office setup with a high-quality microphone on a boom arm and a sleek computer monitor displaying complex graphs. Soft professional lighting, clear and sharp focus.',
  },
  {
    name: 'Gourmet Culinary',
    prompt: 'A high-end culinary shot of a gourmet pasta dish with fresh basil and parmesan shavings, steam rising. Soft side-lighting, dark rustic wooden background, vibrant colors, 8k professional food photography.',
  },
];

interface PromptInputProps {
  initialPrompt?: string;
  onGenerationStart?: (jobId: string) => void;
}

const PromptInput = ({ initialPrompt = '', onGenerationStart }: PromptInputProps) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [selectedStyle, setSelectedStyle] = useState('Custom');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [duration, setDuration] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      const matchedStyle = STYLES.find(s => s.prompt === initialPrompt);
      setSelectedStyle(matchedStyle ? matchedStyle.name : 'Custom');
    }
  }, [initialPrompt]);

  const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const styleName = e.target.value;
    setSelectedStyle(styleName);
    const style = STYLES.find(s => s.name === styleName);
    if (style && style.prompt) {
      setPrompt(style.prompt);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    setIsGenerating(true);
    setError('');

    try {
      const res = await fetch('/api/videos/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          title: prompt.trim().slice(0, 80),
          aspectRatio,
          duration,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error('Please sign in to generate videos');
        }
        throw new Error(data.error || 'Failed to generate video');
      }

      if (onGenerationStart && data.videoJobId) {
        onGenerationStart(data.videoJobId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-background border border-border rounded-2xl shadow-sm">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <label htmlFor="prompt" className="text-sm font-semibold text-foreground">
            What would you like to create?
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Style:</span>
            <select 
              className="px-2 py-1 bg-accent border border-border rounded text-xs font-medium outline-none focus:ring-1 focus:ring-primary"
              value={selectedStyle}
              onChange={handleStyleChange}
            >
              {STYLES.map(style => (
                <option key={style.name} value={style.name}>{style.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <textarea
          id="prompt"
          rows={4}
          className="w-full p-4 bg-muted/50 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
          placeholder="A cinematic shot of a cyberpunk city street at night, neon signs reflecting on wet pavement, 8k, highly detailed..."
          value={prompt}
          onChange={(e) => {
            setPrompt(e.target.value);
            setSelectedStyle('Custom');
            setError('');
          }}
        />
        
        {error && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-950/30 px-4 py-2 rounded-lg">{error}</p>
        )}
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2">
            <select
              className="px-3 py-1.5 bg-accent border border-border rounded-lg text-xs font-medium outline-none"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
            >
              <option value="16:9">16:9 (Widescreen)</option>
              <option value="9:16">9:16 (Vertical)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="4:3">4:3 (Classic)</option>
            </select>
            <select
              className="px-3 py-1.5 bg-accent border border-border rounded-lg text-xs font-medium outline-none"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            >
              <option value={5}>5 Seconds</option>
              <option value={9}>9 Seconds</option>
            </select>
          </div>
          <button
            disabled={!prompt.trim() || isGenerating}
            onClick={handleGenerate}
            className="px-6 py-2.5 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Generating...
              </span>
            ) : (
              'Generate Video'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptInput;