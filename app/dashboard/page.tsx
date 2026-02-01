"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  LogOut,
  Mail,
  Calendar,
  Settings,
  ArrowRight,
  Shield,
  AlertCircle,
  CheckCircle,
  Bell,
  Activity,
  TrendingUp,
  Eye,
  Sparkles,
  Clock,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = async () => {
    try {
      const response = await axios.get("/api/users/me", {
        withCredentials: true,
      });
      setUser(response.data.user);
    } catch (error: any) {
      console.error("Error:", error);
      setError(error.response?.data?.error || "Failed to load user data");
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
      router.push("/login");
    }
  };

  const handleResendVerification = async () => {
    setSendingEmail(true);
    const loadingToast = toast.loading("Sending verification email...");

    try {
      await axios.post("/api/users/send-verification");
      toast.dismiss(loadingToast);
      toast.success("Verification email sent! Check your inbox.");
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 5000);
    } catch (error: any) {
      console.error("Send email error:", error);
      toast.dismiss(loadingToast);
      toast.error(
        error.response?.data?.error || "Failed to send verification email",
      );
    } finally {
      setSendingEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-neutral-800"></div>
            <div className="absolute inset-0 rounded-full border-2 border-t-white animate-spin"></div>
          </div>
          <p className="text-neutral-400 font-light tracking-wide">
            Loading Dashboard
          </p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-12 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full mb-6">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-2xl font-light text-white mb-3">Access Denied</h2>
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
    <div className="min-h-screen bg-neutral-950">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap");

        * {
          font-family:
            "Inter",
            -apple-system,
            BlinkMacSystemFont,
            sans-serif;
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

        .stagger-1 {
          animation-delay: 0.1s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .stagger-2 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .stagger-3 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .stagger-4 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>

      {/* Navbar */}
      <nav className="bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-800 sticky top-0 z-50 animate-slideDown">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-black" />
              </div>
              <div>
                <h1 className="text-sm font-medium text-white">Dashboard</h1>
                <p className="text-xs text-neutral-500">Welcome back</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push("/settings")}
                className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
              >
                <Settings className="w-4 h-4 text-neutral-400" />
              </button>
              <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors relative">
                <Bell className="w-4 h-4 text-neutral-400" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-px h-6 bg-neutral-800 mx-2"></div>
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
              {user?.isAdmin && (
                <button
                  onClick={() => router.push("/admin")}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  Admin Panel
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Email Verification Banner */}
      {!user?.isVerified && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 animate-slideDown">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <p className="font-medium text-amber-200 text-sm">
                    Email Verification Required
                  </p>
                  <p className="text-xs text-amber-400/80">
                    Verify your email to unlock all features
                  </p>
                </div>
              </div>
              <button
                onClick={handleResendVerification}
                disabled={sendingEmail || emailSent}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium text-sm"
              >
                {emailSent ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Sent!
                  </>
                ) : sendingEmail ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    Send Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-linear-to-br from-neutral-900 via-neutral-900 to-neutral-800 border border-neutral-800 rounded-3xl p-8 lg:p-12 animate-fadeIn">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

          <div className="relative flex items-start gap-8 flex-wrap lg:flex-nowrap">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-neutral-700 shrink-0 bg-neutral-800">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-2xl font-medium bg-linear-to-br from-neutral-700 to-neutral-800">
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

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <h2 className="text-3xl lg:text-4xl font-light text-white truncate">
                  {user?.name}
                </h2>
                {user?.isAdmin && (
                  <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                    <Shield className="w-3 h-3" />
                    Admin
                  </span>
                )}
              </div>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-neutral-400 text-sm">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </p>
                <p className="flex items-center gap-2 text-neutral-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  Joined{" "}
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })
                    : "recently"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => router.push("/profile")}
                className="px-5 py-2.5 bg-white hover:bg-neutral-100 text-black rounded-xl transition-all font-medium flex items-center gap-2 text-sm"
              >
                <Eye className="w-4 h-4" />
                View Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Account Status */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group animate-scaleIn stagger-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-emerald-400" />
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  user?.isVerified
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                {user?.isVerified ? "Verified" : "Pending"}
              </span>
            </div>
            <h3 className="text-neutral-500 text-xs font-medium mb-1 uppercase tracking-wider">
              Status
            </h3>
            <p className="text-2xl font-light text-white">Active</p>
          </div>

          {/* Account Type */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group animate-scaleIn stagger-2">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-neutral-600" />
            </div>
            <h3 className="text-neutral-500 text-xs font-medium mb-1 uppercase tracking-wider">
              Account Type
            </h3>
            <p className="text-2xl font-light text-white">
              {user?.isAdmin ? "Admin" : "Free"}
            </p>
          </div>

          {/* Days Active */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group animate-scaleIn stagger-3">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-xs font-medium text-purple-400">
                +{daysActive}
              </span>
            </div>
            <h3 className="text-neutral-500 text-xs font-medium mb-1 uppercase tracking-wider">
              Days Active
            </h3>
            <p className="text-2xl font-light text-white">{daysActive}</p>
          </div>

          {/* Email Status */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group animate-scaleIn stagger-4">
            <div className="flex items-center justify-between mb-4">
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
              {user?.isVerified && (
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              )}
            </div>
            <h3 className="text-neutral-500 text-xs font-medium mb-1 uppercase tracking-wider">
              Email Status
            </h3>
            <p className="text-2xl font-light text-white">
              {user?.isVerified ? "Verified" : "Unverified"}
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-white">Quick Actions</h3>
              <ArrowRight className="w-5 h-5 text-neutral-600" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => router.push("/profile")}
                className="group p-5 border border-neutral-800 hover:border-neutral-600 rounded-xl hover:bg-neutral-800/50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
                    <User className="w-5 h-5 text-blue-400" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all ml-auto" />
                </div>
                <h4 className="font-medium text-white mb-1 text-sm">
                  View Profile
                </h4>
                <p className="text-xs text-neutral-500">
                  See your complete profile details
                </p>
              </button>

              <button
                onClick={() => router.push(`/profile/${user?.id}`)}
                className="group p-5 border border-neutral-800 hover:border-neutral-600 rounded-xl hover:bg-neutral-800/50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
                    <Eye className="w-5 h-5 text-purple-400" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all ml-auto" />
                </div>
                <h4 className="font-medium text-white mb-1 text-sm">
                  View by ID
                </h4>
                <p className="text-xs text-neutral-500">
                  Access profile using your user ID
                </p>
              </button>

              <button
                onClick={() => router.push("/settings")}
                className="group p-5 border border-neutral-800 hover:border-neutral-600 rounded-xl hover:bg-neutral-800/50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                    <Settings className="w-5 h-5 text-emerald-400" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all ml-auto" />
                </div>
                <h4 className="font-medium text-white mb-1 text-sm">
                  Settings
                </h4>
                <p className="text-xs text-neutral-500">
                  Manage account preferences
                </p>
              </button>

              <button className="group p-5 border border-neutral-800 hover:border-neutral-600 rounded-xl hover:bg-neutral-800/50 transition-all text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-all">
                    <Activity className="w-5 h-5 text-orange-400" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-orange-400 group-hover:translate-x-1 transition-all ml-auto" />
                </div>
                <h4 className="font-medium text-white mb-1 text-sm">
                  Activity Log
                </h4>
                <p className="text-xs text-neutral-500">
                  View recent account activity
                </p>
              </button>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-fadeIn">
            <h3 className="text-lg font-medium text-white mb-6">
              Account Details
            </h3>
            <div className="space-y-3">
              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 font-medium uppercase tracking-wider">
                  User ID
                </p>
                <p className="font-mono text-xs text-neutral-300 break-all">
                  {user?.id}
                </p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 font-medium uppercase tracking-wider">
                  Email
                </p>
                <p className="font-medium text-sm text-white truncate">
                  {user?.email}
                </p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-1 font-medium uppercase tracking-wider">
                  Full Name
                </p>
                <p className="font-medium text-sm text-white">{user?.name}</p>
              </div>

              <div className="p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl">
                <p className="text-xs text-neutral-500 mb-2 font-medium uppercase tracking-wider">
                  Verification
                </p>
                <div className="flex items-center gap-2">
                  {user?.isVerified ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-medium text-emerald-400">
                        Verified
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-medium text-amber-400">
                        Not Verified
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-fadeIn">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-white">Recent Activity</h3>
            <Clock className="w-5 h-5 text-neutral-600" />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">
                  Account Created
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Recently"}
                </p>
              </div>
              <span className="text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                New
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">Last Login</p>
                <p className="text-xs text-neutral-500">Just now</p>
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                Active
              </span>
            </div>

            {user?.updatedAt && (
              <div className="flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
                <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center shrink-0">
                  <Settings className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">
                    Profile Updated
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    {new Date(user.updatedAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span className="text-xs font-medium text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
                  Updated
                </span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
