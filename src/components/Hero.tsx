import React from 'react';

const Hero = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden bg-background text-center">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[40%] h-[60%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[20%] w-[40%] h-[60%] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent border border-border text-xs font-medium text-accent-foreground animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          Powered by Luma AI Gen-3
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
          Turn Your Scripts into <br />
          <span className="text-primary">Cinematic Reality</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          The ultimate AI video generation platform for creators. 
          Transform simple text prompts into high-fidelity, professional-quality videos in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25">
            Start Creating for Free
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-background border border-border text-foreground font-bold rounded-xl hover:bg-accent transition-all">
            View Showcase
          </button>
        </div>

        <div className="pt-16 relative">
          <div className="aspect-video w-full rounded-2xl bg-muted border border-border overflow-hidden shadow-2xl relative group">
             {/* This would be a video or a high-res mock image */}
             <div className="absolute inset-0 bg-[url('/design-assets/vision-script-hero.png')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform cursor-pointer">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1" />
                </div>
             </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/30 blur-2xl rounded-full -z-10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/30 blur-2xl rounded-full -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
