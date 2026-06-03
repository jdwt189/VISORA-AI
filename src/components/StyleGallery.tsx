import React from 'react';

const styles = [
  {
    id: 'lifestyle',
    name: 'Aesthetic Lifestyle',
    description: 'Warm, minimalist morning scenes.',
    image: '/style-library/lifestyle-style.png',
    prompt: 'A cinematic, aesthetic lifestyle shot of a cozy, sunlit minimalist apartment morning scene. A steaming cup of coffee on a wooden table next to a soft linen throw and some green plants. 8k, highly detailed, soft focus background.'
  },
  {
    id: 'travel',
    name: 'Epic Adventure Travel',
    description: 'Grand mountain sunsets and clouds.',
    image: '/style-library/travel-style.png',
    prompt: 'An epic, cinematic travel shot of a lone traveler standing on a rugged mountain peak at sunset, looking out over a sea of clouds and distant snow-capped mountains. Dramatic orange and purple sky, 8k resolution, professional photography.'
  },
  {
    id: 'fashion',
    name: 'Editorial Fashion',
    description: 'Futuristic neon city street fashion.',
    image: '/style-library/fashion-style.png',
    prompt: 'A sleek, high-end fashion editorial shot of a model wearing avant-garde metallic clothing standing in a rainy city street at night. Vibrant neon signs reflecting in the wet pavement, futuristic aesthetic, 8k.'
  },
  {
    id: 'educational',
    name: 'Professional Educational',
    description: 'Clean, professional home office setups.',
    image: '/style-library/educational-style.png',
    prompt: 'A clean, professional studio shot of a modern, minimalist home office setup with a high-quality microphone on a boom arm and a sleek computer monitor displaying complex graphs. Soft professional lighting, clear and sharp focus.'
  },
  {
    id: 'culinary',
    name: 'Gourmet Culinary',
    description: 'Mouth-watering close-up food shots.',
    image: '/style-library/culinary-style.png',
    prompt: 'A high-end culinary shot of a gourmet pasta dish with fresh basil and parmesan shavings, steam rising. Soft side-lighting, dark rustic wooden background, vibrant colors, 8k professional food photography.'
  }
];

const StyleGallery = ({ onSelectStyle }: { onSelectStyle?: (prompt: string) => void }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-foreground">Inspiration Gallery</h3>
        <p className="text-sm text-muted-foreground">Select a style to use as a starting point</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {styles.map((style) => (
          <div 
            key={style.id}
            className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer"
            onClick={() => onSelectStyle?.(style.prompt)}
          >
            <div className="aspect-square bg-muted relative">
              <img 
                src={style.image} 
                alt={style.name} 
                className="w-full h-full object-cover transition-transform group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                <span className="text-white text-xs font-medium">Use this style</span>
              </div>
            </div>
            <div className="p-3">
              <h4 className="text-sm font-semibold text-foreground truncate">{style.name}</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{style.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StyleGallery;
