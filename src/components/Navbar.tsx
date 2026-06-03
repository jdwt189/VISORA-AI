"use client";

import React, { useState, useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';

const Navbar = () => {
  const { data: session, status } = useSession();
  const [credits, setCredits] = useState<{ used: number; limit: number; remaining: number } | null>(null);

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

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-background border-b border-border">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xl">V</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">VisionScript AI</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
        <a href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
        <a href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</a>
      </div>

      <div className="flex items-center gap-4">
        {status === 'authenticated' ? (
          <>
            {credits && (
              <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                {credits.remaining} credits left
              </div>
            )}
            <span className="text-sm text-muted-foreground hidden sm:block">{session.user?.email}</span>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => signIn()}
              className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
            >
              Log in
            </button>
            <a
              href="/pricing"
              className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors shadow-sm"
            >
              Get Started
            </a>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;