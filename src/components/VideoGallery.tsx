"use client";

import React, { useState, useEffect, useCallback } from 'react';

interface Video {
  id: string;
  title: string;
  status: string;
  outputUrl: string | null;
  thumbnailUrl: string | null;
  errorMessage: string | null;
  createdAt: string;
  completedAt: string | null;
}

interface VideoGalleryProps {
  refreshTrigger?: number;
}

const VideoGallery = ({ refreshTrigger = 0 }: VideoGalleryProps) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch('/api/videos?limit=20');
      if (res.ok) {
        const data = await res.json();
        setVideos(data.videos || []);
      }
    } catch {
      // Silently fail — show empty state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos, refreshTrigger]);

  // Auto-refresh every 10s if any videos are processing
  useEffect(() => {
    const hasProcessing = videos.some(v => v.status === 'PENDING' || v.status === 'PROCESSING');
    if (!hasProcessing) return;

    const interval = setInterval(fetchVideos, 10000);
    return () => clearInterval(interval);
  }, [videos, fetchVideos]);

  if (loading) {
    return (
      <div className="w-full text-center py-12">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-muted-foreground">Loading your videos...</p>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="w-full text-center py-12">
        <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">No videos yet</h3>
        <p className="text-sm text-muted-foreground">Write a prompt above and generate your first AI video!</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Recent Generations</h3>
        <span className="text-sm text-muted-foreground">{videos.length} total</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="group relative flex flex-col bg-background border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer">
            <div className="aspect-video bg-muted relative">
              {video.status === 'COMPLETED' && video.thumbnailUrl ? (
                <>
                  <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <a
                      href={video.outputUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-0.5" />
                    </a>
                  </div>
                </>
              ) : video.status === 'COMPLETED' && video.outputUrl ? (
                <>
                  <video
                    src={video.outputUrl}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                    onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
                  />
                </>
              ) : video.status === 'FAILED' ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-red-50 dark:bg-red-950/20">
                  <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span className="text-xs font-medium text-red-500">Failed</span>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-medium text-muted-foreground capitalize">
                    {video.status === 'PENDING' ? 'Queued...' : 'Generating...'}
                  </span>
                </div>
              )}
            </div>
            <div className="p-3">
              <h4 className="text-sm font-semibold text-foreground truncate">{video.title}</h4>
              <p className="text-xs text-muted-foreground mt-1 capitalize">
                {video.status === 'COMPLETED' ? 'Ready' : video.status.toLowerCase()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGallery;