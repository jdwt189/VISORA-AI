"use client";

import React, { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';

const Pricing = () => {
  const { data: session } = useSession();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const tiers = [
    {
      name: 'Starter',
      id: 'STARTER',
      price: '$19',
      description: 'Perfect for casual creators and hobbyists.',
      features: ['30 video minutes / month', 'Standard resolution (720p)', 'Standard processing speed', 'Basic support'],
      cta: 'Start with Starter',
      popular: false,
    },
    {
      name: 'Pro',
      id: 'PRO',
      price: '$49',
      description: 'Ideal for influencers and digital marketers.',
      features: ['Unlimited video minutes*', '4K resolution (2160p)', 'Priority processing', 'Advanced editing tools', 'Priority email support'],
      cta: 'Go Pro Now',
      popular: true,
    },
    {
      name: 'Enterprise',
      id: 'ENTERPRISE',
      price: '$199',
      description: 'Built for teams and high-volume production.',
      features: ['Team accounts (up to 5)', 'API Access', 'Custom branding & watermarks', 'Dedicated account manager', 'SLA guaranteed uptime'],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  const handleCheckout = async (planId: string) => {
    if (!session) {
      signIn();
      return;
    }

    setLoadingPlan(planId);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert(err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto text-center space-y-4 mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-foreground">Simple, Transparent Pricing</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose the plan that fits your creative needs and start producing AI videos at scale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {tiers.map((tier) => (
          <div 
            key={tier.name}
            className={`relative flex flex-col p-8 bg-background border ${tier.popular ? 'border-primary shadow-xl shadow-primary/10' : 'border-border'} rounded-2xl transition-all hover:-translate-y-1`}
          >
            {tier.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                MOST POPULAR
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-foreground mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">{tier.price}</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{tier.description}</p>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80">
                  <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleCheckout(tier.id)}
              disabled={loadingPlan === tier.id}
              className={`w-full py-3 px-6 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                tier.popular
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-accent text-accent-foreground hover:bg-accent/80'
              }`}
            >
              {loadingPlan === tier.id ? (
                <>
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                tier.cta
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;