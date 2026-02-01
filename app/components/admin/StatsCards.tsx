"use client";

import { LucideIcon } from 'lucide-react';

interface StatCard {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

interface StatsCardsProps {
  stats: StatCard[];
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`bg-neutral-900 border ${stat.borderColor} rounded-2xl p-6 transition-all hover:border-neutral-700`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 ${stat.bgColor} border ${stat.borderColor} rounded-xl flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
            </div>
          </div>
          <p className="text-neutral-400 text-sm mb-1">{stat.title}</p>
          <p className="text-3xl font-light text-white">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}