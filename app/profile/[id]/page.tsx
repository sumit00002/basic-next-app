"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, ArrowLeft, Calendar, AlertCircle } from 'lucide-react';
import axios from 'axios';

export default function UserProfile({ params }: any) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const userId = params.id;

  useEffect(() => {
    if (userId) {
      fetchUserById();
    }
  }, [userId]);

  const fetchUserById = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}`);
      setUser(response.data.user);
    } catch (error: any) {
      console.error('User fetch error:', error);
      setError(error.response?.data?.error || 'User not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading user profile...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">User Not Found</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => router.back()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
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
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 border border-slate-300 rounded-lg hover:bg-white transition flex items-center gap-2 bg-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header Background - Different color for other users */}
          <div className="bg-linear-to-r from-slate-600 to-slate-700 h-32"></div>
          
          <div className="px-8 pb-8">
            {/* Profile Picture & Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-12">
              <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full border-4 border-white shadow-lg mb-4 sm:mb-0">
                <User className="w-12 h-12 sm:w-16 sm:h-16 text-slate-600" />
              </div>
              <div className="sm:ml-6 text-center sm:text-left flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{user?.name || 'User'}</h1>
                <p className="text-slate-600 mt-1 flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </p>
                <p className="text-sm text-slate-500 mt-2">Viewing public profile</p>
              </div>
            </div>

            {/* Profile Details */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* User Information */}
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">User Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Name</p>
                    <p className="font-medium text-slate-900">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Email</p>
                    <p className="font-medium text-slate-900">{user?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">User ID</p>
                    <p className="font-medium text-slate-900 text-xs font-mono break-all">{userId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Joined</p>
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

              {/* Status */}
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-semibold text-slate-900 mb-4 text-lg">Status</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Account Status</span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      {user?.isVerified ? 'Verified' : 'Active'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Account Type</span>
                    <span className="font-medium text-slate-900">
                      {user?.isAdmin ? 'Admin' : 'User'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Member For</span>
                    <span className="font-medium text-slate-900">
                      {user?.createdAt 
                        ? Math.floor((new Date().getTime() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)) + ' days'
                        : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Banner */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 font-medium">Public Profile View</p>
                <p className="text-sm text-blue-700 mt-1">You are viewing the public profile of this user. Some information may be hidden for privacy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}