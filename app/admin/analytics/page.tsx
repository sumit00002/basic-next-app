"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  TrendingUp, Users, Activity, BarChart3, ArrowLeft, 
  Calendar, UserPlus, UserCheck 
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminNav from '@/app/components/admin/AdminNav';

export default function AnalyticsDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/users/admin/stats');
      setStats(response.data.stats);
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

  const metrics = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      change: '+12%',
      icon: Users,
      color: 'blue',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      textColor: 'text-blue-400',
    },
    {
      title: 'Verified Users',
      value: stats?.verifiedUsers || 0,
      change: '+8%',
      icon: UserCheck,
      color: 'emerald',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
      textColor: 'text-emerald-400',
    },
    {
      title: 'New This Month',
      value: stats?.newUsersMonth || 0,
      change: '+23%',
      icon: UserPlus,
      color: 'purple',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      textColor: 'text-purple-400',
    },
    {
      title: 'Active Today',
      value: stats?.newUsersToday || 0,
      change: '+5%',
      icon: Activity,
      color: 'red',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      textColor: 'text-red-400',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-lg">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium text-white mb-1">Analytics</h1>
              <p className="text-neutral-400 text-sm">Monitor user growth and activity</p>
            </div>
            <button
              onClick={() => router.push('/admin')}
              className="px-4 py-2 bg-neutral-800 text-white rounded-xl hover:bg-neutral-700 transition-all text-sm font-medium flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className={`bg-neutral-900 border ${metric.borderColor} rounded-2xl p-6 transition-all hover:border-neutral-700`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${metric.bgColor} border ${metric.borderColor} rounded-xl flex items-center justify-center`}>
                  <metric.icon className={`w-5 h-5 ${metric.textColor}`} />
                </div>
                <span className="text-emerald-400 text-sm font-medium">{metric.change}</span>
              </div>
              <p className="text-neutral-400 text-sm mb-1">{metric.title}</p>
              <p className="text-3xl font-light text-white">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Growth Timeline */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">Growth Timeline</h3>
              <p className="text-sm text-neutral-400">User signups over time</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-white font-medium text-sm">Today</p>
                  <p className="text-neutral-500 text-xs">New signups</p>
                </div>
              </div>
              <span className="text-2xl font-light text-white">{stats?.newUsersToday || 0}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="text-white font-medium text-sm">This Week</p>
                  <p className="text-neutral-500 text-xs">Last 7 days</p>
                </div>
              </div>
              <span className="text-2xl font-light text-white">{stats?.newUsersWeek || 0}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-white font-medium text-sm">This Month</p>
                  <p className="text-neutral-500 text-xs">Last 30 days</p>
                </div>
              </div>
              <span className="text-2xl font-light text-white">{stats?.newUsersMonth || 0}</span>
            </div>
          </div>
        </div>

        {/* User Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Verification Status</h3>
                <p className="text-sm text-neutral-400">Email verification</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Verified</span>
                <span className="text-emerald-400 font-medium">{stats?.verifiedUsers || 0}</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all"
                  style={{ 
                    width: `${stats?.totalUsers ? (stats.verifiedUsers / stats.totalUsers) * 100 : 0}%` 
                  }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Unverified</span>
                <span className="text-yellow-400 font-medium">{stats?.unverifiedUsers || 0}</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-yellow-500 h-full rounded-full transition-all"
                  style={{ 
                    width: `${stats?.totalUsers ? (stats.unverifiedUsers / stats.totalUsers) * 100 : 0}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">User Roles</h3>
                <p className="text-sm text-neutral-400">Role distribution</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Admins</span>
                <span className="text-purple-400 font-medium">{stats?.adminUsers || 0}</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-purple-500 h-full rounded-full transition-all"
                  style={{ 
                    width: `${stats?.totalUsers ? (stats.adminUsers / stats.totalUsers) * 100 : 0}%` 
                  }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Regular Users</span>
                <span className="text-blue-400 font-medium">{(stats?.totalUsers || 0) - (stats?.adminUsers || 0)}</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-blue-500 h-full rounded-full transition-all"
                  style={{ 
                    width: `${stats?.totalUsers ? ((stats.totalUsers - stats.adminUsers) / stats.totalUsers) * 100 : 0}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}