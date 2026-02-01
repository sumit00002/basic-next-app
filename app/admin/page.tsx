"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, UserCheck, UserX, Shield, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminNav from '@/app/components/admin/AdminNav';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/users/admin/stats');
      setStats(response.data.stats);
      setRecentUsers(response.data.recentUsers);
    } catch (error: any) {
      console.error('Error:', error);
      if (error.response?.status === 403) {
        toast.error('Admin access required');
        router.push('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'blue',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      textColor: 'text-blue-400',
    },
    {
      title: 'Verified Users',
      value: stats?.verifiedUsers || 0,
      icon: UserCheck,
      color: 'emerald',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
      textColor: 'text-emerald-400',
    },
    {
      title: 'Unverified Users',
      value: stats?.unverifiedUsers || 0,
      icon: UserX,
      color: 'red',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      textColor: 'text-red-400',
    },
    {
      title: 'Admin Users',
      value: stats?.adminUsers || 0,
      icon: Shield,
      color: 'purple',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      textColor: 'text-purple-400',
    },
  ];

  const growthStats = [
    { label: 'Today', value: stats?.newUsersToday || 0 },
    { label: 'This Week', value: stats?.newUsersWeek || 0 },
    { label: 'This Month', value: stats?.newUsersMonth || 0 },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-lg sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-medium text-white mb-1">Admin Dashboard</h1>
              <p className="text-neutral-400 text-sm">Manage users and monitor system</p>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 bg-neutral-800 text-white rounded-xl hover:bg-neutral-700 transition-all text-sm font-medium"
            >
              Back to Dashboard
            </button>
          </div>
          <AdminNav />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => (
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

        {/* Growth Stats */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">New Signups</h3>
              <p className="text-sm text-neutral-400">User growth over time</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {growthStats.map((stat, i) => (
              <div key={i} className="text-center p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
                <p className="text-neutral-400 text-sm mb-2">{stat.label}</p>
                <p className="text-2xl font-light text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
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
            {recentUsers.map((user, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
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

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => router.push('/admin/users')}
            className="group p-6 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-white font-medium mb-1">Manage Users</h3>
            <p className="text-neutral-400 text-sm">View, search, and manage all users</p>
          </button>

          <button
            onClick={() => toast.success('Feature coming soon!')}
            className="group p-6 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-400" />
              </div>
              <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-white font-medium mb-1">System Settings</h3>
            <p className="text-neutral-400 text-sm">Configure application settings</p>
          </button>
        </div>
      </div>
    </div>
  );
}