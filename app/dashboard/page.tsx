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
      const response = await axios.get("/api/users/me");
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
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-slate-600 font-medium">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
            <User className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Access Denied
          </h2>
          <p className="text-slate-600 mb-8">{error}</p>
          <button
            onClick={() => router.push("/login")}
            className="w-full px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition font-medium"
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
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-xs text-slate-500">Manage your account</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push("/settings")}
                className="p-2 hover:bg-slate-100 rounded-lg transition"
              >
                <Settings className="w-5 h-5 text-slate-600" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition relative">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2 text-sm font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Email Verification Banner */}
      {!user?.isVerified && (
        <div className="bg-linear-to-r from-yellow-400 to-orange-500 border-b border-yellow-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Email Verification Required
                  </p>
                  <p className="text-sm text-white/90">
                    Verify your email to unlock all features and secure your
                    account.
                  </p>
                </div>
              </div>
              <button
                onClick={handleResendVerification}
                disabled={sendingEmail || emailSent}
                className="px-5 py-2.5 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium text-sm shadow-lg"
              >
                {emailSent ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Email Sent!
                  </>
                ) : sendingEmail ? (
                  <>
                    <div className="w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    Send Verification Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative flex items-center gap-6 flex-wrap">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border-2 border-white/30 shrink-0">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold truncate">{user?.name}</h2>
                {user?.isAdmin && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-1.5">
                    <Shield className="w-4 h-4" />
                    Admin
                  </span>
                )}
              </div>
              <p className="flex items-center gap-2 text-white/90 mb-2">
                <Mail className="w-4 h-4" />
                {user?.email}
              </p>
              <p className="flex items-center gap-2 text-white/80 text-sm">
                <Calendar className="w-4 h-4" />
                Member since{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "today"}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => router.push("/profile")}
                className="px-5 py-2.5 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-xl transition font-medium flex items-center gap-2"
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
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  user?.isVerified
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {user?.isVerified ? "Verified" : "Pending"}
              </span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-1">
              Account Status
            </h3>
            <p className="text-2xl font-bold text-slate-900">Active</p>
          </div>

          {/* Account Type */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-indigo-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-1">
              Account Type
            </h3>
            <p className="text-2xl font-bold text-slate-900">
              {user?.isAdmin ? "Admin" : "Free"}
            </p>
          </div>

          {/* Days Active */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-xs font-semibold text-purple-600">
                +{daysActive}
              </span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-1">
              Days Active
            </h3>
            <p className="text-2xl font-bold text-slate-900">{daysActive}</p>
          </div>

          {/* Email Status */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  user?.isVerified ? "bg-blue-100" : "bg-orange-100"
                }`}
              >
                <Mail
                  className={`w-6 h-6 ${user?.isVerified ? "text-blue-600" : "text-orange-600"}`}
                />
              </div>
              {user?.isVerified && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-1">
              Email Status
            </h3>
            <p className="text-2xl font-bold text-slate-900">
              {user?.isVerified ? "Verified" : "Unverified"}
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions - Takes 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Quick Actions
              </h3>
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-indigo-600" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => router.push("/profile")}
                className="group p-5 border-2 border-slate-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 transition">
                    <User className="w-5 h-5 text-indigo-600 group-hover:text-white transition" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition ml-auto" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  View Profile
                </h4>
                <p className="text-sm text-slate-600">
                  See your complete profile details and information
                </p>
              </button>

              <button
                onClick={() => router.push(`/profile/${user?.id}`)}
                className="group p-5 border-2 border-slate-200 rounded-xl hover:border-purple-600 hover:bg-purple-50 transition text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition">
                    <Eye className="w-5 h-5 text-purple-600 group-hover:text-white transition" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition ml-auto" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  View by ID
                </h4>
                <p className="text-sm text-slate-600">
                  Access your profile using your unique user ID
                </p>
              </button>

              <button
                onClick={() => router.push("/settings")}
                className="group p-5 border-2 border-slate-200 rounded-xl hover:border-green-600 hover:bg-green-50 transition text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-600 transition">
                    <Settings className="w-5 h-5 text-green-600 group-hover:text-white transition" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-green-600 group-hover:translate-x-1 transition ml-auto" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">Settings</h4>
                <p className="text-sm text-slate-600">
                  Manage your account preferences and security
                </p>
              </button>

              <button className="group p-5 border-2 border-slate-200 rounded-xl hover:border-orange-600 hover:bg-orange-50 transition text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-600 transition">
                    <Activity className="w-5 h-5 text-orange-600 group-hover:text-white transition" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-orange-600 group-hover:translate-x-1 transition ml-auto" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  Activity Log
                </h4>
                <p className="text-sm text-slate-600">
                  View your recent account activity and login history
                </p>
              </button>
            </div>
          </div>

          {/* Account Info - Takes 1 column */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Account Details
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-linear-to-br from-slate-50 to-slate-100 rounded-xl">
                <p className="text-xs text-slate-600 mb-1 font-medium">
                  User ID
                </p>
                <p className="font-mono text-xs text-slate-900 break-all">
                  {user?.id}
                </p>
              </div>

              <div className="p-4 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl">
                <p className="text-xs text-slate-600 mb-1 font-medium">
                  Email Address
                </p>
                <p className="font-medium text-sm text-slate-900 truncate">
                  {user?.email}
                </p>
              </div>

              <div className="p-4 bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl">
                <p className="text-xs text-slate-600 mb-1 font-medium">
                  Full Name
                </p>
                <p className="font-medium text-sm text-slate-900">
                  {user?.name}
                </p>
              </div>

              <div className="p-4 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl">
                <p className="text-xs text-slate-600 mb-2 font-medium">
                  Verification Status
                </p>
                <div className="flex items-center gap-2">
                  {user?.isVerified ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-700">
                        Verified Account
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-semibold text-yellow-700">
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
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900">
              Recent Activity
            </h3>
            <Activity className="w-5 h-5 text-slate-400" />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-linear-to-r from-indigo-50 to-purple-50 rounded-xl">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  Account Created
                </p>
                <p className="text-xs text-slate-600 truncate">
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
              <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
                New
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-linear-to-r from-green-50 to-emerald-50 rounded-xl">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  Last Login
                </p>
                <p className="text-xs text-slate-600">Just now</p>
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
                Active
              </span>
            </div>

            {user?.updatedAt && (
              <div className="flex items-center gap-4 p-4 bg-linear-to-r from-blue-50 to-cyan-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flexshrink-0">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">
                    Profile Updated
                  </p>
                  <p className="text-xs text-slate-600 truncate">
                    {new Date(user.updatedAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span className="text-xs font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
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
