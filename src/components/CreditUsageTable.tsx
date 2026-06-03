"use client";

import React, { useState, useEffect } from 'react';

interface UsageRecord {
  id: string;
  title: string | null;
  status: string;
  creditsCost: number | null;
  createdAt: string;
}

const CreditUsageTable = () => {
  const [usage, setUsage] = useState<UsageRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const res = await fetch('/api/videos?limit=10');
        if (res.ok) {
          const data = await res.json();
          setUsage(data.videos || []);
        }
      } catch (err) {
        console.error("Failed to fetch usage:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsage();
  }, []);

  if (loading) {
    return <div className="py-8 text-center text-muted-foreground">Loading usage history...</div>;
  }

  if (usage.length === 0) {
    return <div className="py-8 text-center text-muted-foreground border border-dashed border-border rounded-xl">No usage history found.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th className="py-4 px-4 font-semibold text-sm text-foreground">Date</th>
            <th className="py-4 px-4 font-semibold text-sm text-foreground">Activity</th>
            <th className="py-4 px-4 font-semibold text-sm text-foreground">Status</th>
            <th className="py-4 px-4 font-semibold text-sm text-foreground text-right">Credits</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {usage.map((item) => (
            <tr key={item.id} className="hover:bg-accent/50 transition-colors">
              <td className="py-4 px-4 text-sm text-muted-foreground">
                {new Date(item.createdAt).toLocaleDateString()}
              </td>
              <td className="py-4 px-4 text-sm font-medium text-foreground">
                {item.title || 'Video Generation'}
              </td>
              <td className="py-4 px-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  item.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' : 
                  item.status === 'FAILED' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-right font-mono text-foreground">
                -{item.creditsCost || 0}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CreditUsageTable;
