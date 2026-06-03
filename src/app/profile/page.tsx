"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Sidebar from '@/components/Sidebar';
import CreditUsageTable from '@/components/CreditUsageTable';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [subscription, setSubscription] = useState<any>(null);
  const [loadingSub, setLoadingSub] = useState(true);
  const [portalLoading, setPortalLoading] = useState(false);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const res = await fetch('/api/subscription');
        if (res.ok) {
          const data = await res.json();
          setSubscription(data);
        }
      } catch (err) {
        console.error("Failed to fetch subscription:", err);
      } finally {
        setLoadingSub(false);
      }
    };

    if (status === 'authenticated') {
      fetchSubscription();
    }
  }, [status]);

  const handleManageBilling = async () => {
    setPortalLoading(true);
    try {
      const res = await fetch('/api/subscription', { method: 'POST' });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Failed to open billing portal");
      }
    } catch (err) {
      console.error("Portal error:", err);
      alert("Failed to connect to billing portal");
    } finally {
      setPortalLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-4">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">Please sign in to view your profile and manage your subscription.</p>
          <a href="/api/auth/signin" className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold">Sign In</a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <h1 className="text-lg font-bold">Profile & Settings</h1>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 max-w-5xl mx-auto w-full">
          {/* User Section */}
          <section className="bg-card border border-border rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-accent rounded-full border-4 border-background overflow-hidden flex-shrink-0">
              {session?.user?.image ? (
                <img src={session.user.image} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-muted-foreground">
                  {session?.user?.name?.[0] || session?.user?.email?.[0] || '?'}
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left space-y-1">
              <h2 className="text-2xl font-bold">{session?.user?.name || 'VisionScript User'}</h2>
              <p className="text-muted-foreground">{session?.user?.email}</p>
              <div className="pt-2">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
                  {subscription?.planTier || 'Loading...'}
                </span>
              </div>
            </div>
            <button className="px-6 py-2 bg-accent hover:bg-accent/80 text-foreground rounded-xl text-sm font-bold transition-colors border border-border">
              Edit Profile
            </button>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Subscription Card */}
            <div className="lg:col-span-1 space-y-8">
              <section className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <h3 className="font-bold text-lg">Subscription</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <span className={`font-bold ${subscription?.status === 'ACTIVE' ? 'text-green-500' : 'text-yellow-500'}`}>
                      {subscription?.status || '---'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Next Billing</span>
                    <span className="font-medium">
                      {subscription?.currentPeriodEnd ? new Date(subscription.currentPeriodEnd).toLocaleDateString() : '---'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between items-end text-sm mb-1">
                    <span className="text-muted-foreground">Credits Usage</span>
                    <span className="font-bold">{subscription?.creditsUsed || 0} / {subscription?.creditsLimit || 0}</span>
                  </div>
                  <div className="h-2 w-full bg-accent rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-500" 
                      style={{ width: `${Math.min(100, ((subscription?.creditsUsed || 0) / (subscription?.creditsLimit || 1)) * 100)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground text-center">Resets on {subscription?.currentPeriodEnd ? new Date(subscription.currentPeriodEnd).toLocaleDateString() : 'next billing date'}</p>
                </div>

                <button 
                  onClick={handleManageBilling}
                  disabled={portalLoading || !subscription?.stripeCustomerId}
                  className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {portalLoading ? 'Opening...' : 'Manage Billing & Plan'}
                </button>
              </section>

              <section className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg">Support</h3>
                <p className="text-sm text-muted-foreground">Need help with your account or generations?</p>
                <button className="w-full py-3 bg-accent hover:bg-accent/80 text-foreground rounded-xl font-bold text-sm border border-border transition-colors">
                  Contact Support
                </button>
              </section>
            </div>

            {/* History Table */}
            <div className="lg:col-span-2">
              <section className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h3 className="font-bold text-lg">Credits Usage History</h3>
                  <p className="text-sm text-muted-foreground">Your last 10 generations and their credit costs.</p>
                </div>
                <CreditUsageTable />
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
