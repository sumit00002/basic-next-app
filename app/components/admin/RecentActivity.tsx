"use client";

import { Activity, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface RecentUser {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
}

interface RecentActivityProps {
  users: RecentUser[];
}

export default function RecentActivity({ users }: RecentActivityProps) {
  const router = useRouter();

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">Recent Users</h3>
            <p className="text-sm text-neutral-400">Latest signups</p>
          </div>
        </div>
        <button
          onClick={() => router.push('/admin/users')}
          className="text-blue-400 hover:text-blue-300 transition-all text-sm font-medium flex items-center gap-2"
        >
          View All
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user._id}
            className="flex items-center gap-4 p-4 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                {user.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm truncate">{user.name}</p>
              <p className="text-neutral-500 text-xs truncate">{user.email}</p>
            </div>
            <div className="flex items-center gap-2">
              {user.isVerified ? (
                <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg font-medium">
                  Verified
                </span>
              ) : (
                <span className="px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs rounded-lg font-medium">
                  Pending
                </span>
              )}
              <span className="text-neutral-500 text-xs">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}