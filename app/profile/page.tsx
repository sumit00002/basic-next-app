"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  LogOut,
  Settings,
  Calendar,
  ArrowLeft,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock,
  Activity,
  Sparkles,
} from "lucide-react";
import axios from "axios";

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
      const response = await axios.get("/api/users/me");
      setUser(response.data.user);
    } catch (error: any) {
      console.error("Profile fetch error:", error);
      setError(error.response?.data?.message || "Failed to load profile");
      if (error.response?.status === 401) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get("/api/users/logout");
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          * {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `}</style>
        <div className="text-center space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-neutral-800"></div>
            <div className="absolute inset-0 rounded-full border-2 border-t-white animate-spin"></div>
          </div>
          <p className="text-neutral-400 font-light tracking-wide">
            Loading Profile
          </p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          * {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `}</style>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-12 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full mb-6">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-2xl font-light text-white mb-3">
            Unable to Load Profile
          </h2>
          <p className="text-neutral-400 mb-8 font-light">{error}</p>
          <button
            onClick={() => router.push("/login")}
            className="w-full px-6 py-3 bg-white text-black rounded-lg hover:bg-neutral-100 transition-all font-medium"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const daysActive = user?.createdAt
    ? Math.floor(
        (new Date().getTime() - new Date(user.createdAt).getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : 0;

  return (
    <div className="min-h-screen bg-neutral-950 py-8 px-4">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.4s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation */}
        <div className="flex items-center justify-between animate-slideDown">
          <button
            onClick={() => router.push("/dashboard")}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white rounded-lg transition-all flex items-center gap-2 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push("/settings")}
              className="p-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 rounded-lg transition-all"
            >
              <Settings className="w-4 h-4 text-neutral-400" />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all flex items-center gap-2 text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Profile Header Card */}
        <div className="relative overflow-hidden bg-neutral-900 border border-neutral-800 rounded-3xl animate-fadeIn">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

          {/* Header Gradient */}
          <div className="relative h-32 bg-linear-to-r from-neutral-800 via-neutral-800 to-neutral-700"></div>

          <div className="relative px-6 lg:px-8 pb-8">
            {/* Profile Picture & Main Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-16 sm:-mt-12">
              {/* Avatar */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-neutral-900 shadow-2xl shrink-0">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-neutral-700 to-neutral-800 flex items-center justify-center text-white text-3xl font-medium">
                    {user?.name && user.name.trim().length > 0
                      ? user.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 2)
                      : "?"}
                  </div>
                )}
              </div>

              {/* Name & Email */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-2 flex-wrap">
                  <h1 className="text-3xl lg:text-4xl font-light text-white">
                    {user?.name || "User"}
                  </h1>
                  {user?.isAdmin && (
                    <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                      <Shield className="w-3 h-3" />
                      Admin
                    </span>
                  )}
                  {user?.isVerified && (
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
                <p className="text-neutral-400 flex items-center justify-center sm:justify-start gap-2 text-sm">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Status
            </p>
            <p className="text-xl font-light text-white">Active</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Days Active
            </p>
            <p className="text-xl font-light text-white">{daysActive}</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  user?.isVerified
                    ? "bg-emerald-500/10 border border-emerald-500/20"
                    : "bg-amber-500/10 border border-amber-500/20"
                }`}
              >
                <Mail
                  className={`w-5 h-5 ${user?.isVerified ? "text-emerald-400" : "text-amber-400"}`}
                />
              </div>
            </div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Email Status
            </p>
            <p className="text-xl font-light text-white">
              {user?.isVerified ? "Verified" : "Pending"}
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Account Type
            </p>
            <p className="text-xl font-light text-white">
              {user?.isAdmin ? "Admin" : "Free"}
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Account Information */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-scaleIn">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-medium text-white">
                Account Information
              </h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">
                  Full Name
                </p>
                <p className="font-medium text-white">{user?.name}</p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">
                  Email Address
                </p>
                <p className="font-medium text-white">{user?.email}</p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 uppercase tracking-wider">
                  User ID
                </p>
                <p className="font-mono text-xs text-neutral-300 break-all">
                  {user?.id}
                </p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-2 uppercase tracking-wider">
                  Member Since
                </p>
                <p className="font-medium text-white flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-neutral-500" />
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-scaleIn">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-medium text-white">
                Account Status
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
                <span className="text-neutral-400 text-sm">Status</span>
                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium">
                  Active
                </span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
                <span className="text-neutral-400 text-sm">Email Verified</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user?.isVerified
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                  }`}
                >
                  {user?.isVerified ? "Verified" : "Pending"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
                <span className="text-neutral-400 text-sm">Account Type</span>
                <span className="font-medium text-white text-sm">
                  {user?.isAdmin ? "Admin" : "Free"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
                <span className="text-neutral-400 text-sm">Days Active</span>
                <span className="font-medium text-white text-sm">
                  {daysActive} days
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-neutral-400 text-sm">Last Updated</span>
                <span className="font-medium text-white text-sm">
                  {user?.updatedAt
                    ? new Date(user.updatedAt).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Section */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-fadeIn">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-lg font-medium text-white">Recent Activity</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 shrink-0"></div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium mb-1">
                  Account Created
                </p>
                <p className="text-neutral-500 text-xs">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 shrink-0"></div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium mb-1">
                  Profile Last Updated
                </p>
                <p className="text-neutral-500 text-xs">
                  {user?.updatedAt
                    ? new Date(user.updatedAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Recently"}
                </p>
              </div>
            </div>

            {user?.isVerified && (
              <div className="flex items-start gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 shrink-0"></div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium mb-1">
                    Email Verified
                  </p>
                  <p className="text-neutral-500 text-xs">
                    Your email address has been verified
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}