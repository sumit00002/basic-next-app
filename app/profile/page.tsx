"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, LogOut, Settings, Calendar, ArrowLeft } from 'lucide-react';
import axios from 'axios';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get('/api/users/me');
      setUser(response.data.user);
    } catch (error: any) {
      console.error('Profile fetch error:', error);
      setError(error.response?.data?.message || 'Failed to load profile');
      if (error.response?.status === 401) {
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get('/api/users/logout');
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <User className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => router.push('/login')}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.push('/dashboard')}
          className="mb-6 px-4 py-2 border text-black cursor-pointer border-slate-300 rounded-lg hover:bg-white transition flex items-center gap-2 bg-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header Background */}
          <div className="bg-linear-to-r from-indigo-600 to-indigo-700 h-32"></div>
          
          <div className="px-8 pb-8">
            {/* Profile Picture & Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-12">
              <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full border-4 border-white shadow-lg mb-4 sm:mb-0">
                <User className="w-12 h-12 sm:w-16 sm:h-16 text-indigo-600" />
              </div>
              <div className="sm:ml-6 text-center sm:text-left flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{user?.name || 'User'}</h1>
                <p className="text-slate-600 mt-1 flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex gap-3">
                <button
                  onClick={() => router.push('/settings')}
                  className="px-4 py-2 border cursor-pointer text-black border-slate-300 rounded-lg hover:bg-slate-50 transition flex items-center gap-2"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 cursor-pointer bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

            {/* Profile Details */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Account Information */}
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">Account Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Full Name</p>
                    <p className="font-medium text-slate-900">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Email Address</p>
                    <p className="font-medium text-slate-900">{user?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">User ID</p>
                    <p className="font-medium text-slate-900 text-xs font-mono">{user?.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Member Since</p>
                    <p className="font-medium text-slate-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">Account Status</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Status</span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      Active
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Email Verified</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user?.isVerified 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {user?.isVerified ? 'Yes' : 'Pending'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Account Type</span>
                    <span className="font-medium text-slate-900">
                      {user?.isAdmin ? 'Admin' : 'Free'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Last Updated</span>
                    <span className="font-medium text-slate-900 text-sm">
                      {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Section */}
            <div className="mt-6 p-6 bg-linear-to-r from-indigo-50 to-indigo-100 rounded-xl">
              <h3 className="font-semibold text-slate-900 mb-3 text-lg">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  <span className="text-slate-700">Account created on {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  <span className="text-slate-700">Profile last updated {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'recently'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}