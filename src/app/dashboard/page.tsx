"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import PromptInput from '@/components/PromptInput';
import VideoGallery from '@/components/VideoGallery';
import StyleGallery from '@/components/StyleGallery';
import Sidebar from '@/components/Sidebar';

export default function Dashboard() {
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [galleryRefresh, setGalleryRefresh] = useState(0);
  const [credits, setCredits] = useState<{ used: number; limit: number; remaining: number } | null>(null);
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      fetch('/api/videos/generate')
        .then(r => r.json())
        .then(data => {
          if (data.remaining !== undefined) setCredits(data);
        })
        .catch(() => {});
    }
  }, [session]);

  const handleSelectStyle = (prompt: string) => {
    setSelectedPrompt(prompt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerationStart = (_jobId: string) => {
    setGalleryRefresh(prev => prev + 1);
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <h1 className="text-lg font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            {credits && (
              <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                {credits.remaining} / {credits.limit} credits
              </div>
            )}
            {session?.user && (
              <span className="text-sm text-muted-foreground hidden sm:block">{session.user.email}</span>
            )}
            <div className="w-8 h-8 bg-accent rounded-full border border-border" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Welcome back{session?.user?.name ? `, ${session.user.name.split(' ')[0]}` : ', Creator'}
            </h2>
            <p className="text-muted-foreground">Ready to turn your next idea into a masterpiece?</p>
          </div>

          <PromptInput initialPrompt={selectedPrompt} onGenerationStart={handleGenerationStart} />

          <StyleGallery onSelectStyle={handleSelectStyle} />

          <VideoGallery refreshTrigger={galleryRefresh} />
        </div>
      </main>
    </div>
  );
}
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
